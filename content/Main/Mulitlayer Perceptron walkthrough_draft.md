# Giải thích chi tiết `MLPFromScratch`: pipeline, shape và từng dòng code

> **Trọng tâm tài liệu:** hiểu *code đang làm gì ở mỗi bước*, shape của từng tensor có nghĩa gì, và tham số được cập nhật ra sao. Phần toán được rút gọn (chỉ những gì cần để đọc hiểu code); nếu cần chứng minh sâu hơn về softmax/cross-entropy/gradient, xem file giải thích `SoftmaxRegression` (code ở đây tái dùng đúng ý tưởng đó).
>
> **Điểm khác lớn so với `SoftmaxRegression`:**
> 1. Có **nhiều tầng** (Linear → ReLU → Dropout → …) nên cần **lan truyền ngược (backpropagation)** qua từng tầng.
> 2. Dùng **PyTorch tensor**, nhưng **không dùng autograd**: toàn bộ đạo hàm được viết tay.
> 3. Có **Momentum**, **Dropout**, **weight decay**, **Early Stopping** và phát hiện **phân kỳ (NaN/Inf)**.

---

## 1. Bản đồ các thành phần trong file

```
mlp.py
├── softmax_cross_entropy(logits, y)   → (loss, delta)      loss + gradient theo logits
├── linear_backward(layer, a_in, delta)→ (dW, db, grad_in)  ngược qua tầng Linear
├── relu_backward(a_in, grad)          → grad_in            ngược qua ReLU
├── class InvertedDropout              ← tầng Dropout tự viết (có lưu mask)
├── forward_with_cache(model, X)       → (logits, cache)    xuôi + lưu lại để ngược
├── backward(cache, grad_out, wd)      → grad_in            ngược qua cả mạng, ghi .grad
├── class SGDMomentum                  ← cập nhật tham số bằng SGD + Momentum
└── class MLPFromScratch
      ├── __init__   dựng mạng nn.Sequential + khởi tạo Kaiming
      ├── _evaluate / _mean_loss      đánh giá (loss, accuracy) theo batch
      ├── fit        vòng huấn luyện + Early Stopping + khôi phục trọng số tốt nhất
      └── predict    dự đoán nhãn
```

Mối quan hệ giữa chúng khi huấn luyện một batch:

```
 forward_with_cache ──► softmax_cross_entropy ──► backward ──► SGDMomentum.step
   (logits, cache)         (loss, delta)         (ghi .grad)   (cập nhật W, b)
                                                   │
                                  gọi linear_backward / relu_backward / (mask của Dropout)
```

---

## 2. Ký hiệu và bảng shape

Mạng mặc định: `hidden_sizes=[128, 64]` ⇒ `sizes = [784, 128, 64, 10]`. Một batch có $B$ ảnh (mặc định `batch_size=128`).

### 2.1. Cấu trúc các tầng (khi `dropout > 0`)

```
 idx  tầng                 vào → ra           tham số
 ───  ───────────────────  ────────────────   ─────────────────────────────
  0   Linear(784 → 128)    (B,784) → (B,128)  weight (128,784)  bias (128,)
  1   ReLU                 (B,128) → (B,128)  —
  2   InvertedDropout(p)   (B,128) → (B,128)  — (có mask (B,128))
  3   Linear(128 → 64)     (B,128) → (B,64)   weight (64,128)   bias (64,)
  4   ReLU                 (B,64)  → (B,64)   —
  5   InvertedDropout(p)   (B,64)  → (B,64)   — (có mask (B,64))
  6   Linear(64 → 10)      (B,64)  → (B,10)   weight (10,64)    bias (10,)   ← tầng ra → logits
```

Khi `dropout = 0`, hai tầng Dropout (idx 2 và 5) **không được tạo**; chỉ còn 5 tầng.

**Số tham số (mặc định):** $784\cdot128+128=100\,480$; $128\cdot64+64=8\,256$; $64\cdot10+10=650$. Tổng $=109\,386$.

### 2.2. Bảng biến chính

| Biến | Shape | Hàng / cột nghĩa là gì |
|---|---|---|
| `X` | `(N, 784)` | hàng = một ảnh, cột = một pixel |
| `y` | `(N,)` (int64) | nhãn nguyên $0..9$ của từng ảnh |
| `layer.weight` | `(out, in)` | **hàng $o$ = trọng số của nơ-ron đầu ra $o$** (nó "nhìn" `in` đặc trưng đầu vào); cột $i$ = đặc trưng đầu vào $i$ |
| `layer.bias` | `(out,)` | một bias cho mỗi nơ-ron đầu ra |
| `a_in`, `a` | `(B, số nơ-ron của tầng)` | hàng = một mẫu, cột = một nơ-ron/đặc trưng |
| `logits` | `(B, 10)` | `logits[n,k]` = điểm thô của mẫu $n$ cho lớp $k$ |
| `delta` | `(B, 10)` | $\partial J/\partial \text{logits}=(P-Y)/B$ |
| `dW` | giống `weight` | đạo hàm theo từng trọng số |
| `db` | giống `bias` | đạo hàm theo từng bias |
| `velocity[j]` | giống `params[j]` | "vận tốc" Momentum của tham số thứ $j$ |

> **Lưu ý quy ước PyTorch:** `nn.Linear.weight` có shape `(out, in)` — **chuyển vị** so với `W` shape `(d, K)` ở `SoftmaxRegression`. Vì vậy ở đây forward dùng `weight.T`, còn gradient là `delta.T @ a_in` (còn bên Softmax là `X.T @ diff`). Hai dạng này **là một**, chỉ khác cách xếp trục.

---

## 3. Pipeline

### 3.1. Một bước huấn luyện trên một mini-batch (dropout bật)

```
 X[idx] (B×784)
    │  Linear   a = a_in @ Wᵀ + b
    ▼
 (B×128) ──ReLU──► (B×128) ──Dropout(×mask)──► (B×128)
    │  Linear
    ▼
 (B×64)  ──ReLU──► (B×64)  ──Dropout(×mask)──► (B×64)
    │  Linear
    ▼
 logits (B×10)
    │  softmax_cross_entropy(logits, y[idx])
    ▼
 loss (scalar)  +  delta (B×10) = (P − Y)/B
    │
    │  backward: đi NGƯỢC danh sách cache
    ▼
 Linear3: dW3,db3 ; grad (B×64)
   → Dropout: grad × mask → ReLU: grad × 1{a_in>0}
 Linear2: dW2,db2 ; grad (B×128)
   → Dropout: grad × mask → ReLU: grad × 1{a_in>0}
 Linear1: dW1,db1 ; grad (B×784)   ← bị bỏ đi (không có tầng nào phía trước)
    │
    ▼  mỗi weight.grad = dW + weight_decay·weight ; bias.grad = db
 SGDMomentum.step():  v ← μ·v − lr·grad ;  param ← param + v
```

### 3.2. Một epoch + Early Stopping

```
 ┌── epoch e ────────────────────────────────────────────────────────────┐
 │ model.train()  (Dropout BẬT)                                          │
 │   perm = randperm(N)                                                  │
 │   for mỗi batch:  forward → loss,delta → (loss hữu hạn?) → backward   │
 │                   → optimizer.step()                                  │
 │ model.eval()   (Dropout TẮT)                                          │
 │   train_ce, train_acc = _evaluate(X, y)        ← trên TOÀN tập train  │
 │   train_loss = train_ce + 0.5·wd·Σ‖W‖²                                │
 │   (nếu có val) val_loss, val_acc = _evaluate(X_val, y_val)            │
 │        val_loss < best_loss ?                                         │
 │           có  → lưu best_loss, best_epoch_, sao lưu trọng số, waiting=0│
 │           không → waiting += 1 ; waiting ≥ patience → DỪNG SỚM        │
 └───────────────────────────────────────────────────────────────────────┘
 hết vòng → nạp lại best_weights (nếu có)
```

### 3.3. Dự đoán

```
 X_new (M×784) ─chia batch eval_batch_size─► forward_with_cache (Dropout tắt)
        ─► logits (m×10) ─► argmax(dim=1) ─► chỉ số (m,) ─► nối lại (M,) ─► classes_[chỉ số]
```

---

## 4. Toán cần thiết (rút gọn)

**Lan truyền xuôi một tầng Linear:** $a_{no}=\sum_i a^{\text{in}}_{ni}W_{oi}+b_o$, tức $a=a^{\text{in}}W^\top+\mathbf 1b^\top$.

**Gradient theo logits** (đã chứng minh ở file Softmax): loss $J=\frac1B\sum_n[\log\sum_ke^{s_{nk}}-s_{n,y_n}]$ có

$$
\delta=\frac{\partial J}{\partial \text{logits}}=\frac{P-Y}{B},\qquad Y\text{ là one-hot}.
$$

Hệ số $\frac1B$ **đã nằm sẵn trong `delta`**, nên mọi tổng theo mẫu ở các tầng dưới chỉ cần cộng, không chia thêm.

**Chain rule qua tầng Linear.** Gọi $\delta_{no}=\partial J/\partial a_{no}$ (gradient đến từ phía trên):

$$
\frac{\partial J}{\partial W_{oi}}=\sum_n\delta_{no}\,a^{\text{in}}_{ni},\quad
\frac{\partial J}{\partial b_o}=\sum_n\delta_{no},\quad
\frac{\partial J}{\partial a^{\text{in}}_{ni}}=\sum_o\delta_{no}\,W_{oi}.
$$

Viết ma trận: $dW=\delta^\top a^{\text{in}}$ `(out×N)@(N×in)=(out×in)`, $db=\mathbf 1^\top\delta$, $\text{grad\_in}=\delta\,W$ `(N×out)@(out×in)=(N×in)`.

**Qua ReLU:** $a=\max(0,a^{\text{in}})$ ⇒ $\partial a/\partial a^{\text{in}}=\mathbb 1\{a^{\text{in}}>0\}$ nên $\text{grad\_in}=\text{grad}\odot\mathbb 1\{a^{\text{in}}>0\}$ ($\odot$ = nhân từng phần tử; tại đúng 0 quy ước đạo hàm $=0$).

**Qua Dropout:** $a=x\odot m$ ⇒ $\text{grad\_in}=\text{grad}\odot m$ (cùng mask đã dùng ở forward).

**Weight decay (L2):** thêm $\frac\lambda2\sum_l\|W_l\|_F^2$ vào loss ⇒ $dW_l\mathrel{+}=\lambda W_l$ (không áp cho bias).

**Momentum:** $v\leftarrow\mu v-\eta g,\quad \theta\leftarrow\theta+v$.

---

## 5. Giải thích từng thành phần

### 5.1. `softmax_cross_entropy` — loss và gradient theo logits

```python
def softmax_cross_entropy(logits, y):
    """Cross-Entropy ổn định và gradient theo logits: (P - Y) / N."""
    N = logits.shape[0]
    z = logits - logits.max(dim=1, keepdim=True).values
    log_probs = z - torch.log(torch.exp(z).sum(dim=1, keepdim=True))
    loss = -log_probs[torch.arange(N), y].mean()

    delta = torch.exp(log_probs)
    delta[torch.arange(N), y] -= 1.0
    delta /= N
    return loss, delta
```

**Ý nghĩa:** hàm trả về **hai thứ**: (1) `loss` — số đo mô hình sai bao nhiêu; (2) `delta` — "mũi tên khởi đầu" cho backpropagation (đạo hàm của loss theo logits).

| Dòng | Toán | Shape |
|---|---|---|
| `N = logits.shape[0]` | số mẫu trong batch | scalar |
| `logits.max(dim=1, keepdim=True).values` | $m_n=\max_ks_{nk}$ | `(N,1)` |
| `z = logits - ...` | $s_{nk}-m_n$ (ổn định số, broadcast `(N,K)-(N,1)`) | `(N,K)` |
| `torch.exp(z).sum(dim=1, keepdim=True)` | $\sum_ke^{z_{nk}}$ | `(N,1)` |
| `log_probs = z - torch.log(...)` | $\log p_{nk}=z_{nk}-\log\sum_le^{z_{nl}}$ | `(N,K)` |
| `log_probs[torch.arange(N), y]` | $\log p_{n,y_n}$ — log-xác suất của lớp đúng | `(N,)` |
| `-(...).mean()` | $J=-\frac1N\sum_n\log p_{n,y_n}$ | scalar |
| `torch.exp(log_probs)` | $P$ (xác suất) | `(N,K)`, **tensor mới** |
| `delta[arange(N), y] -= 1.0` | $P-Y$ (trừ one-hot) | `(N,K)` |
| `delta /= N` | $(P-Y)/N$ | `(N,K)` |

**Khác biệt cú pháp so với NumPy:**
- Torch dùng `dim=` và `keepdim=` (NumPy: `axis=`, `keepdims=`).
- `tensor.max(dim=1)` trả về một *cặp* `(values, indices)`; `.values` lấy phần giá trị lớn nhất.
- `torch.arange(N)` tương đương `np.arange(N)`; `log_probs[torch.arange(N), y]` là fancy indexing chọn **một ô mỗi hàng** (đúng ô lớp đúng). Điều kiện: `y` phải là tensor **int64 (`long`)** — vì thế `fit` có `.long()`.
- `delta` là tensor mới (từ `torch.exp`), nên `-=` và `/=` tại chỗ **không làm hỏng** `log_probs` hay `logits`.

**Hình minh hoạ `delta`** (N=3, K=3, y=[0,2,1]):

```
   P (softmax)              Y (one-hot, ảo)             delta = (P − Y)/3
 [0.60 0.30 0.10]  y=0     [1 0 0]                    [−0.133  0.100  0.033]
 [0.20 0.20 0.60]  y=2  −  [0 0 1]          ÷3  =     [ 0.067  0.067 −0.133]
 [0.25 0.50 0.25]  y=1     [0 1 0]                    [ 0.083 −0.167  0.083]
   ô lớp đúng: ÂM  (cần tăng điểm)      ô lớp sai: DƯƠNG (cần giảm điểm)
```

> `loss` ở đây **chỉ là cross-entropy**, không gồm weight decay. Phần L2 chỉ được cộng vào lúc *báo cáo* `train_loss` trong `fit`, và được đưa vào gradient ở hàm `backward`.

---

### 5.2. `linear_backward` — ngược qua tầng Linear

```python
def linear_backward(layer, a_in, delta):
    dW = delta.T @ a_in
    db = delta.sum(dim=0)
    grad_in = delta @ layer.weight
    return dW, db, grad_in
```

Ở đây `delta` là **gradient của loss theo đầu ra của tầng Linear** (tên "delta" dùng lại cho gradient đang chảy ngược). `a_in` là đầu vào của tầng đó, lấy từ cache.

```
 dW      = deltaᵀ     @  a_in         (out×N) @ (N×in)  = (out×in)    ← cùng shape weight
 db      = Σ theo hàng của delta                          = (out,)     ← cùng shape bias
 grad_in = delta      @  weight       (N×out) @ (out×in) = (N×in)     ← cùng shape a_in
```

**Đọc ý nghĩa từng ô:**
- `dW[o, i] = Σ_n delta[n,o]·a_in[n,i]`: *"nơ-ron đầu ra $o$ sai bao nhiêu (delta) nhân với đặc trưng đầu vào $i$ sáng bao nhiêu (a_in), cộng qua mọi mẫu"*. Cực giống `grad_W` của Softmax, chỉ chuyển vị.
- `db[o]`: tổng sai số của nơ-ron $o$ qua mọi mẫu (`dim=0` thu gọn trục mẫu).
- `grad_in[n, i] = Σ_o delta[n,o]·W[o,i]`: mỗi đặc trưng đầu vào $i$ của mẫu $n$ nhận "trách nhiệm" từ **mọi** nơ-ron đầu ra, theo trọng số nối chúng. Đây là thứ được **chuyển xuống tầng phía dưới** để tiếp tục lan truyền ngược.

Quy tắc kiểm shape: *đạo hàm luôn cùng shape với đại lượng của nó* — `dW` phải như `weight`, `grad_in` phải như `a_in`.

---

### 5.3. `relu_backward`

```python
def relu_backward(a_in, grad):
    return grad * (a_in > 0).float()
```

| Biểu thức | Giải thích | Shape |
|---|---|---|
| `a_in > 0` | tensor bool: nơ-ron nào đang "mở" (đầu vào dương) | `(N,F)` |
| `.float()` | `True→1.0`, `False→0.0` | `(N,F)` |
| `grad * (...)` | nhân **từng phần tử**: gradient chỉ đi qua nơ-ron đang mở | `(N,F)` |

```
 a_in (trước ReLU)       mask 1{a_in>0}        grad vào         grad ra
 [ 1.0  2.0 −0.5]       [1 1 0]               [0.3 0.4 0.5]    [0.3 0.4 0.0]
 [ 3.0  0.0  3.5]       [1 0 1]               [0.6 0.7 0.8]    [0.6 0.0 0.8]
                               ↑ đúng 0 → mask 0 (strict >)
```

**Chú ý:** `a_in` ở đây là **đầu vào của ReLU (pre-activation)**, đúng với thứ `forward_with_cache` lưu dưới tên `a_in` cho tầng ReLU.

---

### 5.4. `InvertedDropout` — Dropout tự viết

```python
class InvertedDropout(nn.Module):
    def __init__(self, p):
        super().__init__()
        self.p = p
        self.mask = None

    def forward(self, x):
        if not self.training or self.p == 0:
            self.mask = None
            return x
        self.mask = (torch.rand_like(x) >= self.p).to(x.dtype) / (1 - self.p)
        return x * self.mask
```

**Ý tưởng:** khi huấn luyện, **tắt ngẫu nhiên** mỗi nơ-ron với xác suất $p$ (ép mạng không phụ thuộc quá vào vài nơ-ron ⇒ giảm overfit). Các nơ-ron còn lại được **nhân $\frac1{1-p}$** ("inverted") để *kỳ vọng* activation giữ nguyên:

$$
\mathbb E[m]=(1-p)\cdot\frac1{1-p}+p\cdot0=1\ \Rightarrow\ \mathbb E[x\odot m]=x.
$$

Nhờ vậy lúc dự đoán **không cần co/giãn gì cả**, chỉ việc tắt Dropout.

| Dòng | Giải thích |
|---|---|
| `super().__init__()` | bắt buộc khi kế thừa `nn.Module` (khởi tạo lớp cha, trong đó có cờ `self.training`) |
| `self.training` | cờ do `model.train()` / `model.eval()` bật/tắt trên **mọi submodule** |
| `torch.rand_like(x)` | tensor cùng shape/dtype/device với `x`, giá trị ngẫu nhiên đều trên $[0,1)$ |
| `>= self.p` | `True` với xác suất $1-p$ ⇒ nơ-ron **được giữ** |
| `.to(x.dtype)` | bool → float cùng dtype với `x` |
| `/ (1 - self.p)` | co giãn bù kỳ vọng ⇒ mask chỉ nhận giá trị $0$ hoặc $\frac1{1-p}$ |
| `self.mask = ...` | **lưu mask** để backward dùng đúng mask này |

```
 x        = [1  2  3  4]
 rand     = [0.7 0.2 0.9 0.4]      p = 0.5
 giữ?     = [ T   F   T   F ]
 mask     = [ 2   0   2   0 ]      (= giữ/(1−p))
 out      = [ 2   0   6   0 ]
```

**Hệ quả quan trọng:** vì mask lưu trong module (`self.mask`), `backward` phải được gọi **sau forward của đúng batch đó** và trước forward kế tiếp (nếu không mask bị ghi đè). Code đảm bảo điều này (forward → loss → backward theo thứ tự). Trong chế độ eval, `mask = None` và `return x` (trả đúng tensor đầu vào, không sao chép).

---

### 5.5. `forward_with_cache` — xuôi và lưu lại

```python
def forward_with_cache(model, X):
    cache = []
    a = X
    for layer in model:
        a_in = a
        if isinstance(layer, nn.Linear):
            a = a_in @ layer.weight.T + layer.bias
        elif isinstance(layer, nn.ReLU):
            a = torch.relu(a_in)
        elif isinstance(layer, InvertedDropout):
            a = layer(a_in)  # Dropout cũng là lớp tự cài ở trên.
        cache.append((layer, a_in, a))
    return a, cache
```

**Ý nghĩa:** tự đi qua từng tầng của `nn.Sequential` theo đúng thứ tự, đồng thời **ghi nhớ đầu vào/đầu ra từng tầng** vào `cache`, vì backprop cần chúng (ví dụ `dW` cần `a_in`, ReLU cần `a_in` để biết nơ-ron nào mở).

| Dòng | Giải thích |
|---|---|
| `for layer in model` | `nn.Sequential` là *iterable*, duyệt theo thứ tự các tầng |
| `a_in = a` | đầu vào của tầng hiện tại = đầu ra tầng trước (lần đầu là `X`) |
| `isinstance(layer, nn.Linear)` | kiểm tra **loại** tầng để chọn phép tính |
| `a_in @ layer.weight.T + layer.bias` | $a=a^{\text{in}}W^\top+b$: `(N,in)@(in,out)+(out,)=(N,out)` (bias broadcast xuống mọi hàng) |
| `torch.relu(a_in)` | $\max(0,\cdot)$ từng phần tử |
| `layer(a_in)` | gọi `forward` của `InvertedDropout` (tôn trọng `self.training`) |
| `cache.append((layer, a_in, a))` | lưu bộ ba (tầng, đầu vào, đầu ra) |

**Cache sau một forward (mặc định, dropout > 0):** danh sách 7 phần tử:

```
 cache[0] = (Linear1,  X      (B×784), a (B×128))
 cache[1] = (ReLU,     (B×128), (B×128))
 cache[2] = (Dropout,  (B×128), (B×128))
 cache[3] = (Linear2,  (B×128), (B×64))
 cache[4] = (ReLU,     (B×64),  (B×64))
 cache[5] = (Dropout,  (B×64),  (B×64))
 cache[6] = (Linear3,  (B×64),  logits (B×10))
```

Giá trị trả về `a` cuối cùng chính là **logits** `(B,10)`. Đây là bản tự cài tương đương `model(X)`, nhưng có cache.

**Cú pháp:** `isinstance(obj, Class)` kiểm tra kiểu; tuple `(layer, a_in, a)` giúp sau này unpack: `for layer, a_in, a_out in ...`.

---

### 5.6. `backward` — lan truyền ngược toàn mạng

```python
def backward(cache, grad_out, weight_decay=0.0):
    grad = grad_out
    for layer, a_in, a_out in reversed(cache):
        if isinstance(layer, nn.Linear):
            dW, db, grad = linear_backward(layer, a_in, grad)
            layer.weight.grad = dW + weight_decay * layer.weight
            layer.bias.grad = db
        elif isinstance(layer, nn.ReLU):
            grad = relu_backward(a_in, grad)
        elif isinstance(layer, InvertedDropout) and layer.mask is not None:
            grad = grad * layer.mask
    return grad
```

**Ý nghĩa:** bắt đầu với `grad = delta` (gradient theo logits), **đi ngược** từ tầng cuối về tầng đầu; mỗi tầng nhận `grad` (gradient theo *đầu ra* của nó) và biến thành `grad` mới (gradient theo *đầu vào* của nó) — đó chính là chain rule. Với tầng Linear, ngoài việc chuyển `grad` xuống dưới còn **ghi gradient vào `.grad` của tham số** để optimizer dùng.

| Điểm | Giải thích |
|---|---|
| `reversed(cache)` | duyệt ngược danh sách: tầng cuối trước |
| `grad` được tái gán ở mỗi nhánh | "dòng gradient" chảy xuống |
| `layer.weight.grad = dW + weight_decay * layer.weight` | $dW+\lambda W$: gộp gradient của phần L2 (chỉ trọng số) |
| `layer.bias.grad = db` | bias **không** weight decay |
| nhánh Dropout: `grad * layer.mask` | ngược qua Dropout (bỏ qua nếu `mask is None`, tức eval/p=0) |
| `a_out` | không dùng trong hàm (chỉ để unpack đủ 3 phần tử) |

**Luồng shape (mặc định):**

```
 grad_out (B×10)
 Linear3 : dW3 (10×64), db3 (10,),  grad → (B×64)
 Dropout : grad (B×64) ⊙ mask
 ReLU    : grad (B×64) ⊙ 1{a_in>0}
 Linear2 : dW2 (64×128), db2 (64,), grad → (B×128)
 Dropout : grad ⊙ mask
 ReLU    : grad ⊙ 1{a_in>0}
 Linear1 : dW1 (128×784), db1 (128,), grad → (B×784)   ← giá trị trả về, không ai dùng
```

**Cú pháp đáng chú ý:**
- Gán `layer.weight.grad = tensor` là hợp lệ khi tensor cùng shape với `weight`. Đây là cách ta *tự điền* gradient mà không cần autograd. (Vì hàm được gọi trong `torch.no_grad()` nên `dW + wd * weight` không bị theo dõi bởi autograd.)
- Thứ tự `elif` của Dropout phải đặt kiểm tra `layer.mask is not None` để không nhân với `None`.

> Dòng gradient đi qua tầng Dropout **trước** rồi mới tới ReLU là vì thứ tự forward là `ReLU → Dropout`; backward luôn là thứ tự ngược lại.

---

### 5.7. `SGDMomentum` — bộ cập nhật tham số

```python
class SGDMomentum:
    def __init__(self, params, lr, momentum=0.9):
        self.params = list(params)
        self.lr = lr
        self.momentum = momentum
        self.velocity = [torch.zeros_like(p) for p in self.params]

    def step(self):
        with torch.no_grad():
            for p, v in zip(self.params, self.velocity):
                v.mul_(self.momentum).sub_(self.lr * p.grad)
                p.add_(v)
```

**Ý nghĩa Momentum:** thay vì đi đúng bước $-\eta g$, ta giữ một "vận tốc" $v$ tích luỹ các gradient trước đó — như quả bóng lăn xuống dốc: đi nhanh hơn theo hướng ổn định, và triệt tiêu dao động ngang.

$$
v\leftarrow\mu v-\eta g,\qquad p\leftarrow p+v.
$$

| Dòng | Giải thích |
|---|---|
| `list(params)` | `model.parameters()` là *generator* (chỉ duyệt được một lần); đổi thành list để dùng lại mỗi `step`. Thứ tự: `W1, b1, W2, b2, W3, b3` |
| `torch.zeros_like(p)` | vận tốc khởi tạo $=0$, cùng shape/dtype với từng tham số |
| `zip(self.params, self.velocity)` | ghép từng tham số với vận tốc tương ứng |
| `v.mul_(μ)` | $v\leftarrow\mu v$ **tại chỗ** (hậu tố `_` = in-place) |
| `.sub_(self.lr * p.grad)` | $v\leftarrow v-\eta g$ (trả về `v`, nên có thể nối chuỗi) |
| `p.add_(v)` | $p\leftarrow p+v$ tại chỗ |
| `with torch.no_grad()` | bắt buộc: sửa tại chỗ một tham số `requires_grad=True` ngoài `no_grad` sẽ lỗi |

**Ví dụ số:** $p=1$, gradient luôn $g=0.5$, $\eta=0.1$, $\mu=0.9$:

```
 bước 1: v = 0.9·0      − 0.05 = −0.0500 → p = 0.9500
 bước 2: v = 0.9·(−.05) − 0.05 = −0.0950 → p = 0.8550
 bước 3: v = 0.9·(−.095)− 0.05 = −0.1355 → p = 0.7195
 ...   |v| tiến dần tới  η·g/(1−μ) = 0.5   (nhanh gấp 1/(1−μ) = 10 lần SGD thường)
```

Mỗi tham số có vận tốc riêng cùng shape: `velocity[0]` shape `(128,784)` (cho `W1`), `velocity[1]` shape `(128,)` (cho `b1`), v.v.

---

### 5.8. `MLPFromScratch.__init__` — dựng mạng

```python
def __init__(self, hidden_sizes=[128, 64], lr=0.05, momentum=0.9,
             max_epochs=15, batch_size=128, dropout=0.0,
             weight_decay=0.0, patience=5, seed=42, eval_batch_size=1024):
    self.sizes = [784] + list(hidden_sizes) + [10]
    self.classes_ = np.arange(10)
    ...
    if seed is not None:
        torch.manual_seed(seed)
    layers = []
    for i in range(len(self.sizes) - 1):
        lin = nn.Linear(self.sizes[i], self.sizes[i + 1])
        nn.init.kaiming_normal_(
            lin.weight,
            nonlinearity="linear" if i == len(self.sizes) - 2 else "relu",
        )
        nn.init.zeros_(lin.bias)
        layers.append(lin)
        if i < len(self.sizes) - 2:
            layers.append(nn.ReLU())
            if dropout > 0:
                layers.append(InvertedDropout(dropout))
    self.model = nn.Sequential(*layers)
```

**Siêu tham số:**

| Tham số | Ý nghĩa |
|---|---|
| `hidden_sizes` | số nơ-ron mỗi tầng ẩn; `[128,64]` = 2 tầng ẩn |
| `lr` | learning rate $\eta$ |
| `momentum` | hệ số $\mu$ |
| `max_epochs`, `batch_size` | số epoch tối đa, kích thước mini-batch |
| `dropout` | xác suất tắt nơ-ron $p$ (`0` = không dùng) |
| `weight_decay` | hệ số L2 $\lambda$ |
| `patience` | số epoch liên tiếp val_loss không cải thiện thì dừng (`None` = không dừng sớm) |
| `seed` | hạt giống ngẫu nhiên |
| `eval_batch_size` | batch dùng khi đánh giá/dự đoán (chỉ để tiết kiệm bộ nhớ, **không** ảnh hưởng kết quả) |

**Dựng danh sách tầng.** Vòng `for i in range(len(sizes)-1)` tạo $L=\text{len(sizes)}-1$ tầng Linear nối kích thước liên tiếp. Với `sizes=[784,128,64,10]`, $i=0,1,2$:

```
 i=0: Linear(784→128)  + ReLU + [Dropout]
 i=1: Linear(128→64)   + ReLU + [Dropout]
 i=2: Linear(64→10)                         ← tầng cuối: KHÔNG ReLU/Dropout (cần logits thô)
```

Điều kiện `i < len(sizes)-2` chọn các tầng **ẩn** (mọi tầng trừ tầng cuối).

**Khởi tạo Kaiming** (`kaiming_normal_`, mặc định `mode="fan_in"`): trọng số $\sim\mathcal N\big(0,\ \frac{\text{gain}^2}{\text{fan\_in}}\big)$, với `fan_in` = số đầu vào = `weight.shape[1]`.
- Tầng ẩn (theo sau là ReLU): gain $=\sqrt2$ ⇒ $\text{Var}(W)=\frac2{\text{fan\_in}}$.
- Tầng cuối (không ReLU): `nonlinearity="linear"`, gain $=1$ ⇒ $\text{Var}(W)=\frac1{\text{fan\_in}}$.

*Vì sao?* Với đầu ra $a_o=\sum_{i=1}^{\text{fan\_in}}W_{oi}a_i$ có $W$ độc lập, trung bình 0: $\text{Var}(a_o)=\text{fan\_in}\cdot\text{Var}(W)\cdot\mathbb E[a_i^2]$. ReLU triệt tiêu một nửa các giá trị ⇒ $\mathbb E[a_i^2]$ chỉ còn xấp xỉ **một nửa** phương sai tầng trước; nhân $\text{Var}(W)=2/\text{fan\_in}$ bù lại, nên độ lớn activation **không co lại hoặc nổ** khi đi qua nhiều tầng. (Khác với Softmax Regression khởi tạo toàn 0: mạng nhiều tầng **bắt buộc** khởi tạo ngẫu nhiên để phá đối xứng giữa các nơ-ron.)

`nn.init.zeros_(lin.bias)`: bias bắt đầu $=0$.

**Cú pháp:**
- `nn.Sequential(*layers)`: dấu `*` *giải nén* list thành các đối số riêng.
- `hidden_sizes=[128, 64]` là **tham số mặc định dạng list có thể thay đổi (mutable default)** — một bẫy nổi tiếng của Python (cùng một list được dùng chung giữa các lần gọi). Ở đây an toàn vì code chỉ đọc và dùng `list(hidden_sizes)` để sao chép, không sửa nó.
- `self.classes_ = np.arange(10)`: neuron ra thứ $k$ ứng nhãn $k$ (cố định cho MNIST); `784` và `10` đang được viết cứng.

---

### 5.9. `_evaluate` và `_mean_loss` — đánh giá theo batch

```python
def _evaluate(self, X, y):
    total_loss, correct = 0.0, 0
    for start in range(0, len(X), self.eval_batch_size):
        end = start + self.eval_batch_size
        logits, _ = forward_with_cache(self.model, X[start:end])
        loss, _ = softmax_cross_entropy(logits, y[start:end])
        total_loss += float(loss) * len(X[start:end])
        correct += int((logits.argmax(dim=1) == y[start:end]).sum())
    return total_loss / len(X), correct / len(X)
```

**Ý nghĩa:** tính **cross-entropy trung bình** và **accuracy** trên cả một tập, nhưng cắt thành các batch lớn (1024) để không tạo ma trận quá lớn trong bộ nhớ.

| Dòng | Giải thích |
|---|---|
| `X[start:end]` | lát cắt hàng; nếu `end` vượt quá `len(X)` thì tự cắt ngắn (batch cuối nhỏ hơn) |
| `loss, _ = softmax_cross_entropy(...)` | `loss` là **trung bình của batch**; `delta` bị bỏ (`_`) |
| `float(loss) * len(batch)` | nhân ngược về **tổng loss của batch** để cộng dồn |
| `total_loss / len(X)` | chia cho **tổng số mẫu** ⇒ trung bình chính xác toàn tập (kể cả khi batch cuối nhỏ hơn) |
| `logits.argmax(dim=1)` | lớp dự đoán mỗi mẫu `(m,)` |
| `(... == y[...])` | tensor bool: dự đoán đúng? |
| `.sum()` → `int(...)` | đếm số dự đoán đúng, ép về số nguyên Python |

Nếu chỉ lấy trung bình các loss batch rồi chia số batch, batch cuối nhỏ hơn sẽ bị tính trọng số quá cao; cách nhân–chia ở trên tránh điều đó.

`_mean_loss` chỉ là hàm bọc `self._evaluate(X, y)[0]` giữ tương thích API cũ.

> **Hai điều cần nhớ:** (1) kết quả phụ thuộc chế độ `train/eval` của model (Dropout); `fit` gọi `model.eval()` trước khi đánh giá. (2) loss này là cross-entropy **thuần**, không có phần L2.

---

### 5.10. `fit` — huấn luyện

Mình chia `fit` thành 7 giai đoạn.

#### (A) Kiểm tra và chuyển kiểu đầu vào

```python
if (X_val is None) != (y_val is None):
    raise ValueError("Cần truyền đồng thời X_val và y_val.")

if isinstance(X, np.ndarray):
    X = torch.from_numpy(X).float()
if isinstance(y, np.ndarray):
    y = torch.from_numpy(y).long()
...
```

- `(A is None) != (B is None)`: đúng khi **chỉ một trong hai** là `None` ⇒ báo lỗi.
- `torch.from_numpy(X)`: chuyển NumPy → tensor (có thể *dùng chung bộ nhớ* nếu dtype giữ nguyên). `.float()` ép về `float32` (copy nếu đang là float64). `.long()` ép về `int64`, **bắt buộc** để làm chỉ số ở `log_probs[arange, y]`.
- Sau đó kiểm tra `len(X) == len(y)` và tương tự cho tập validation.

#### (B) Chuẩn bị

```python
if self.seed is not None:
    torch.manual_seed(self.seed)
optimizer = SGDMomentum(self.model.parameters(), self.lr, self.momentum)
self.history_ = {"train_loss": [], "train_acc": [], "val_loss": [], "val_acc": [], "epoch_time": []}
self.best_epoch_ = None
self.stopped_early_ = False
self.diverged_ = False
self.fit_time_ = 0.0
self.eval_time_ = 0.0
best_loss = float("inf")
best_weights = None
waiting = 0
```

- Đặt lại seed để `randperm` và mặt nạ Dropout lặp lại được.
- `history_` là dict các list, mỗi epoch thêm một phần tử.
- `best_loss = float("inf")` ⇒ mọi `val_loss` thực đều nhỏ hơn nó ở epoch đầu ⇒ epoch 1 luôn được coi là "tốt nhất tạm thời".
- `best_weights`: sẽ là list bản sao các tham số tốt nhất. `waiting`: đếm số epoch liên tiếp chưa cải thiện.
- Thuộc tính kết thúc bằng `_` (như `history_`, `best_epoch_`): kết quả **được tính khi fit** (quy ước scikit-learn).

#### (C) Bao toàn bộ vòng lặp bằng `torch.no_grad()`

```python
with torch.no_grad():
    for epoch in range(self.max_epochs):
        ...
```

Vì đạo hàm được tính tay, ta **tắt autograd** để PyTorch không xây đồ thị tính toán (tiết kiệm bộ nhớ/thời gian). Đồng thời nhờ `no_grad`, các phép sửa tại chỗ lên tham số (`p.add_`, `p.copy_`) mới được phép.

#### (D) Huấn luyện một epoch

```python
t0 = time.perf_counter()
self.model.train()
perm = torch.randperm(len(X))
for start in range(0, len(X), self.batch_size):
    idx = perm[start:start + self.batch_size]
    logits, cache = forward_with_cache(self.model, X[idx])
    loss, delta = softmax_cross_entropy(logits, y[idx])
    if not torch.isfinite(loss):
        self.diverged_ = True
        break
    backward(cache, delta, weight_decay=self.weight_decay)
    optimizer.step()
```

| Dòng | Giải thích |
|---|---|
| `time.perf_counter()` | đồng hồ độ phân giải cao đo thời gian |
| `self.model.train()` | bật `training=True` cho mọi submodule ⇒ **Dropout hoạt động** |
| `torch.randperm(N)` | hoán vị ngẫu nhiên $0..N-1$ (xáo thứ tự ảnh mỗi epoch) |
| `perm[start:start+B]` | `idx` = chỉ số các ảnh trong batch này (batch cuối có thể ngắn hơn) |
| `X[idx]` | fancy indexing theo hàng bằng tensor chỉ số ⇒ `(B,784)` |
| `forward_with_cache` | xuôi, trả `logits (B,10)` và `cache` |
| `softmax_cross_entropy` | `loss` + `delta (B,10)` |
| `torch.isfinite(loss)` | `False` nếu loss là `NaN`/`Inf` ⇒ **phân kỳ**, đặt cờ và thoát vòng batch |
| `backward(...)` | điền `.grad` cho mọi tham số |
| `optimizer.step()` | cập nhật tham số với Momentum |

Minh hoạ chia batch ($N=10$, `batch_size=4`): `perm=[7,2,9,0,5,3,8,1,6,4]` → batch `[7,2,9,0]`, `[5,3,8,1]`, `[6,4]` (batch cuối chỉ 2 mẫu).

**Vì sao kiểm tra `isfinite` trước `backward`?** Nếu loss đã `NaN/Inf`, gradient và tham số sẽ bị nhiễm `NaN` ngay ở bước này — dừng sớm để không phá trọng số thêm.

#### (E) Xử lý phân kỳ

```python
epoch_seconds = time.perf_counter() - t0
self.fit_time_ += epoch_seconds
if self.diverged_:
    warnings.warn("Loss NaN/Inf: dừng huấn luyện; thử giảm learning rate.", RuntimeWarning)
    break
```

Ghi thời gian huấn luyện (chưa tính đánh giá), nếu phân kỳ thì cảnh báo và thoát vòng epoch. `warnings.warn(msg, RuntimeWarning)` phát cảnh báo mà không làm chương trình dừng với exception.

#### (F) Đánh giá cuối epoch (chế độ eval)

```python
t1 = time.perf_counter()
self.model.eval()
train_ce, train_acc = self._evaluate(X, y)
reg = 0.5 * self.weight_decay * sum(
    float((layer.weight ** 2).sum())
    for layer in self.model if isinstance(layer, nn.Linear)
)
train_loss = train_ce + reg
```

- `model.eval()` ⇒ Dropout tắt ⇒ đo hiệu năng "thật" của mạng.
- `reg = 0.5·λ·Σ_l‖W_l‖²`: `sum(generator)` cộng bình phương trọng số **mọi tầng Linear** (không gồm bias).
- `train_loss = train_ce + reg` — **khớp hàm mục tiêu mà gradient đang tối ưu** (CE + L2).

Sau đó kiểm tra `np.isfinite(train_loss)` (phát hiện phân kỳ ở khâu đánh giá), rồi ghi `train_loss`, `train_acc`, `epoch_time` vào `history_`.

> **Lưu ý:** `train_loss`/`train_acc` được đo lại bằng một lượt forward **ở chế độ eval trên toàn tập train** — không phải trung bình các loss batch (có Dropout) thấy trong lúc huấn luyện. Vì vậy chúng sạch và so sánh được, nhưng tốn thêm một lượt forward toàn tập mỗi epoch.

#### (G) Validation, Early Stopping và khôi phục trọng số tốt nhất

```python
if X_val is not None:
    val_loss, val_acc = self._evaluate(X_val, y_val)
    self.history_["val_loss"].append(val_loss)
    self.history_["val_acc"].append(val_acc)
    if not np.isfinite(val_loss):
        ...break
    if val_loss < best_loss:
        best_loss = val_loss
        self.best_epoch_ = epoch + 1
        best_weights = [p.clone() for p in self.model.parameters()]
        waiting = 0
    else:
        waiting += 1
        if self.patience is not None and waiting >= self.patience:
            self.stopped_early_ = True
            ...
            break
```

- Nếu `val_loss` **cải thiện nghiêm ngặt** (`<`): cập nhật `best_loss`, ghi `best_epoch_` (đếm từ 1), **sao lưu** toàn bộ tham số bằng `p.clone()` (bản sao độc lập, không bị sửa tiếp khi huấn luyện), và đặt lại `waiting = 0`.
- Ngược lại `waiting += 1`; nếu đạt `patience` thì **dừng sớm**.

**Ví dụ timeline** (`patience=3`):

```
 epoch :       1     2     3     4     5     6
 val_loss:   0.50  0.40  0.35  0.36  0.37  0.38
 tốt nhất?    ✓     ✓     ✓     ✗     ✗     ✗
 waiting:     0     0     0     1     2     3  → DỪNG (stopped_early_=True)
 kết quả:  best_epoch_=3,  epochs_trained_=6,  trọng số được khôi phục về epoch 3
```

Sau khi thoát vòng lặp (vẫn nằm trong `no_grad`):

```python
if best_weights is not None and not self.diverged_:
    for p, best in zip(self.model.parameters(), best_weights):
        p.copy_(best)
```

`p.copy_(best)` ghi đè giá trị tham số bằng bản sao tốt nhất **tại chỗ**. Nếu không truyền validation set thì `best_weights` là `None` ⇒ giữ nguyên trọng số của epoch cuối.

Cuối cùng: `self.epochs_trained_ = len(history_["train_loss"])`, `self.model.eval()`, `return self`.

> **Quan sát:** chỉ khôi phục **trọng số**; "vận tốc" Momentum không được lưu (không cần, vì sau `fit` ta không huấn luyện tiếp).

---

### 5.11. `predict`

```python
def predict(self, X):
    if isinstance(X, np.ndarray):
        X = torch.from_numpy(X).float()
    self.model.eval()
    predictions = []
    with torch.no_grad():
        for start in range(0, len(X), self.eval_batch_size):
            logits, _ = forward_with_cache(self.model, X[start:start + self.eval_batch_size])
            predictions.append(logits.argmax(dim=1).cpu().numpy())
    indices = np.concatenate(predictions)
    return self.classes_[indices]
```

| Dòng | Giải thích |
|---|---|
| `self.model.eval()` | tắt Dropout |
| `torch.no_grad()` | không cần đạo hàm khi dự đoán |
| `logits.argmax(dim=1)` | chỉ số lớp có điểm cao nhất mỗi mẫu, `(m,)` |
| `.cpu().numpy()` | đưa về CPU và đổi sang mảng NumPy (cần cho `np.concatenate`) |
| `np.concatenate(predictions)` | nối các mảng `(m_k,)` của từng batch thành `(M,)` |
| `self.classes_[indices]` | đổi chỉ số neuron ra nhãn thật (ở MNIST nhãn = chỉ số) |

Không cần softmax vì chỉ cần thứ hạng điểm (softmax là hàm tăng theo từng điểm nên không đổi vị trí lớn nhất).

---

## 6. Ví dụ số: một tầng Linear + ReLU đi ngược

Lấy $N=2$, đầu vào $d_\text{in}=2$, đầu ra 3 nơ-ron:

```
 a_in = [[1, 2],          weight (3×2) = [[ 1,  0],        bias = [0, 0, 0.5]
         [3, 0]]                          [ 0,  1],
                                          [ 1, −1]]
```

**Forward** `a = a_in @ weightᵀ + bias`:

```
 hàng 0: [1·1+2·0, 1·0+2·1, 1·1+2·(−1)] + bias = [1, 2, −1]   + [0,0,0.5] = [1, 2, −0.5]
 hàng 1: [3·1+0,   0+0,     3·1+0     ] + bias = [3, 0,  3]   + [0,0,0.5] = [3, 0,  3.5]
 ReLU → [[1, 2, 0], [3, 0, 3.5]]       (ô −0.5 bị cắt về 0)
```

Giả sử gradient đi tới **đầu ra của tầng Linear** (`delta`) là `[[1, 0, −1], [0, 2, 1]]`. Khi đó:

```
 dW = deltaᵀ @ a_in
    = [[1,0],[0,2],[−1,1]] @ [[1,2],[3,0]]
    = [[1, 2],
       [6, 0],
       [2,−2]]                      shape (3×2) ✓ cùng weight

 db = delta.sum(dim=0) = [1, 2, 0]                     shape (3,) ✓

 grad_in = delta @ weight
    hàng 0: 1·[1,0] + 0·[0,1] + (−1)·[1,−1] = [0, 1]
    hàng 1: 0·[1,0] + 2·[0,1] +   1·[1,−1] = [1, 1]
    → [[0,1],[1,1]]                                   shape (2×2) ✓ cùng a_in
```

(Với `weight_decay=λ`, `weight.grad = dW + λ·weight`.) **Cho ReLU**, nếu gradient đến từ trên là `[[0.3,0.4,0.5],[0.6,0.7,0.8]]` và pre-activation là `[[1,2,−0.5],[3,0,3.5]]` thì mask `[[1,1,0],[1,0,1]]` cho `[[0.3,0.4,0],[0.6,0,0.8]]`.

### Kiểm chứng gradient viết tay bằng autograd

```python
import torch
import torch.nn.functional as F

m = MLPFromScratch(hidden_sizes=[8, 6], dropout=0.0, weight_decay=0.0)
X = torch.randn(5, 784)
y = torch.randint(0, 10, (5,))

# --- gradient viết tay ---
with torch.no_grad():
    logits, cache = forward_with_cache(m.model, X)
    loss, delta = softmax_cross_entropy(logits, y)
    backward(cache, delta)
manual = [p.grad.clone() for p in m.model.parameters()]

# --- gradient của autograd ---
for p in m.model.parameters():
    p.grad = None
F.cross_entropy(m.model(X), y).backward()

for g_manual, p in zip(manual, m.model.parameters()):
    print(tuple(p.shape), torch.allclose(g_manual, p.grad, atol=1e-6))
```

Tất cả dòng phải in `True`. (Dùng `dropout=0.0` để forward tất định; `weight_decay=0.0` vì `F.cross_entropy` không gồm L2.)

---

## 7. Điểm cần lưu ý ("bẫy")

1. **`train_loss` có L2 còn `val_loss` thì không.** Hai đường cong không cùng thang đo (train bị cộng thêm $\frac\lambda2\sum\|W\|^2$). Khi so sánh overfit, hãy nhớ độ lệch này (hoặc dùng `train_acc` vs `val_acc`).
2. **`train_loss`/`train_acc` đo ở chế độ eval** sau mỗi epoch (Dropout tắt), không phải trung bình các batch lúc train.
3. **Mask Dropout lưu trong module.** Phải gọi `backward` ngay sau forward của cùng batch; đừng chen một forward khác vào giữa.
4. **Chỉ weight decay cho trọng số**, không cho bias (khớp `L2 chỉ áp dụng cho W` ở Softmax).
5. **Early Stopping dùng `<` nghiêm ngặt, không có `min_delta`.** Cải thiện cực nhỏ cũng reset `waiting`.
6. **Chỉ khôi phục trọng số tốt nhất khi có validation set** và không phân kỳ. Không có `X_val` ⇒ dùng trọng số epoch cuối.
7. **Nhãn phải là số nguyên $0..9$**, `X` có 784 cột — `sizes[0]=784` và 10 lớp đang viết cứng.
8. **Chỉ chạy CPU**: không có `.to(device)`.
9. **Lãng phí nhỏ:** tính `grad_in` cho tầng Linear đầu tiên (`B×784`) rồi bỏ; `_evaluate` tính `delta` rồi vứt.
10. **Learning rate hiệu dụng của Momentum** lớn hơn $\frac1{1-\mu}$ lần so với SGD thường (với $\mu=0.9$ là ~10×), nên `lr=0.05` đã khá mạnh; nếu thấy `Loss NaN/Inf` hãy giảm `lr`.
11. **Phân kỳ trong lúc validation** (`val_loss` NaN): cờ `diverged_` bật, trọng số **không** được khôi phục.
12. **Chuỗi seed:** seed đặt ở `__init__` (khởi tạo trọng số) và đặt lại ở `fit` (xáo trộn và Dropout) nên chạy lại cho kết quả giống nhau trên CPU.

---

## 8. Cách dùng và bảng tóm tắt

```python
import numpy as np
# X_train: (N,784) float, đã chia 255 ; y_train: (N,) int 0..9
model = MLPFromScratch(hidden_sizes=[128, 64], lr=0.05, momentum=0.9,
                       max_epochs=30, batch_size=128, dropout=0.2,
                       weight_decay=1e-4, patience=5)
model.fit(X_train, y_train, X_val, y_val)

print(model.best_epoch_, model.epochs_trained_, model.stopped_early_)
print(model.history_["val_acc"][-1])
y_pred = model.predict(X_test)           # (M,) nhãn 0..9
print((y_pred == y_test).mean())
```

### Bảng "dòng code ↔ ý nghĩa toán"

| Code | Ý nghĩa |
|---|---|
| `a_in @ layer.weight.T + layer.bias` | $a=a^{\text{in}}W^\top+b$ |
| `torch.relu(a_in)` | $\max(0,a^{\text{in}})$ |
| `(rand >= p).to(dtype) / (1-p)` | mask Dropout, $\mathbb E[m]=1$ |
| `log_probs[arange(N), y]` | $\log p_{n,y_n}$ (chọn ô lớp đúng) |
| `delta[arange(N), y] -= 1; delta /= N` | $(P-Y)/N=\partial J/\partial\text{logits}$ |
| `delta.T @ a_in` | $dW=\delta^\top a^{\text{in}}$ |
| `delta.sum(dim=0)` | $db=\mathbf 1^\top\delta$ |
| `delta @ layer.weight` | gradient chuyển xuống tầng dưới |
| `grad * (a_in > 0).float()` | ngược qua ReLU |
| `grad * layer.mask` | ngược qua Dropout |
| `dW + weight_decay * layer.weight` | cộng gradient của $\frac\lambda2\|W\|^2$ |
| `v.mul_(μ).sub_(lr*grad); p.add_(v)` | Momentum: $v\leftarrow\mu v-\eta g$, $p\leftarrow p+v$ |
| `val_loss < best_loss` + `waiting` | Early Stopping |
| `p.clone()` / `p.copy_(best)` | sao lưu / khôi phục trọng số tốt nhất |

### Quy tắc nhớ về trục

| Thao tác | Trục bị thu gọn | Ý nghĩa trong file này |
|---|---|---|
| `logits.max/sum(dim=1, keepdim=True)` | cột (lớp) | chuẩn hoá softmax **cho từng mẫu** |
| `delta.sum(dim=0)` | hàng (mẫu) | gom gradient bias **qua các mẫu** |
| `delta.T @ a_in` | chiều mẫu $N$ bị cộng khi nhân ma trận | gom gradient trọng số **qua các mẫu** |
| `logits.argmax(dim=1)` | cột (lớp) | chọn lớp tốt nhất **cho từng mẫu** |

> Ghi nhớ: *"trục nào bị thu gọn thì biến mất khỏi shape"*. Hãy tự hỏi "ta muốn gom thông tin **qua cái gì**?": qua các lớp (để chuẩn hoá phân phối mỗi mẫu) ⇒ `dim=1`; qua các mẫu (để tổng hợp tín hiệu học cho mỗi tham số) ⇒ `dim=0` hoặc phép nhân `deltaᵀ @ a_in`.