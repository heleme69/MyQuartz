
# Giải thích chi tiết `SoftmaxRegression`: từ công thức toán đến từng dòng code

> **Mục tiêu của tài liệu:** sau khi đọc, bạn nhìn vào từng dòng code và biết (1) nó là bước nào của công thức, (2) mỗi ma trận có shape gì, hàng/cột đại diện cho khái niệm nào, (3) cú pháp Python/NumPy đang làm gì, (4) tham số được cập nhật ra sao.
>
> **Cách đọc:** Mục 1–3 là *bức tranh lớn* (ký hiệu, pipeline, toán). Mục 4–9 đi *từng hàm, từng dòng*. Mục 10 là ví dụ số tay tính được để kiểm chứng. Mục 11–12 là bẫy và bảng tóm tắt.

---

## 0. Code đang được giải thích

```python
import numpy as np


class SoftmaxRegression:
    """Softmax Regression với mini-batch SGD và L2 regularization."""

    def __init__(self, lr=0.1, max_epochs=20, batch_size=128, lam=1e-3, seed=42):
        self.lr = lr
        self.max_epochs = max_epochs
        self.batch_size = batch_size
        self.lam = lam
        self.seed = seed

    def _softmax(self, z):
        z = z - z.max(axis=1, keepdims=True)
        exp_z = np.exp(z)
        return exp_z / exp_z.sum(axis=1, keepdims=True)

    def _cross_entropy(self, logits, y):
        """Cross-Entropy từ logits, dùng log-sum-exp để tránh log(0)."""
        z = logits - logits.max(axis=1, keepdims=True)
        return np.mean(np.log(np.exp(z).sum(axis=1)) - z[np.arange(len(y)), y])

    def _loss_and_grad(self, X, y):
        """Loss và gradient trên một batch; L2 chỉ áp dụng cho W."""
        N = len(X)
        logits = X @ self.W + self.b
        probs = self._softmax(logits)
        diff = probs
        diff[np.arange(N), y] -= 1.0
        diff /= N
        grad_W = X.T @ diff + self.lam * self.W
        grad_b = diff.sum(axis=0)
        loss = self._cross_entropy(logits, y) + 0.5 * self.lam * np.sum(self.W ** 2)
        return loss, grad_W, grad_b

    def fit(self, X, y):
        rng = np.random.default_rng(self.seed)
        N, d = X.shape
        self.classes_ = np.unique(y)
        K = len(self.classes_)
        self.W = np.zeros((d, K), dtype=np.float64)
        self.b = np.zeros(K, dtype=np.float64)

        self.loss_history = []
        for _ in range(self.max_epochs):
            indices = rng.permutation(N)
            for start in range(0, N, self.batch_size):
                idx = indices[start:start + self.batch_size]
                _, grad_W, grad_b = self._loss_and_grad(X[idx], y[idx])
                self.W -= self.lr * grad_W
                self.b -= self.lr * grad_b

            loss, _, _ = self._loss_and_grad(X, y)
            self.loss_history.append(float(loss))
        return self

    def predict(self, X):
        logits = X @ self.W + self.b
        return self.classes_[np.argmax(logits, axis=1)]
```

---

## 1. Bài toán, ký hiệu và bảng "toán ↔ code ↔ shape"

### 1.1. Bài toán

Ta có $N$ mẫu (ví dụ $N$ ảnh MNIST). Mỗi mẫu là một vector đặc trưng $x^{(i)}\in\mathbb R^d$ (ảnh $28\times28$ được trải phẳng thành $d=784$ pixel) và một nhãn nguyên $y^{(i)}\in\{0,1,\dots,K-1\}$ ($K=10$ chữ số). Ta muốn mô hình xuất ra, cho mỗi ảnh, **một phân phối xác suất trên $K$ lớp**, rồi chọn lớp có xác suất lớn nhất.

### 1.2. Bảng ánh xạ ký hiệu

| Toán (trong note) | Code | Shape | Ý nghĩa của shape |
|---|---|---|---|
| $x^{(i)}\in\mathbb R^d$ | `X[i]` | `(d,)` | đặc trưng của ảnh $i$ (784 pixel) |
| ma trận thiết kế | `X` | `(N, d)` | **hàng = một ảnh**, **cột = một pixel (đặc trưng)** |
| $y^{(i)}$ | `y[i]` | scalar (int) | chỉ số lớp đúng của ảnh $i$ |
| vector nhãn | `y` | `(N,)` | mỗi phần tử là một nhãn nguyên, **chưa** phải one-hot |
| $w_a$ (trọng số lớp $a$) | `W[:, a]` | `(d,)` | "khuôn mẫu" (template) pixel của lớp $a$ |
| $W=[w_1,\dots,w_K]$ | `self.W` | `(d, K)` | **hàng $j$ = pixel $j$**, **cột $a$ = lớp $a$**; `W[j,a]` = pixel $j$ đóng góp bao nhiêu vào điểm lớp $a$ |
| $b_a$ (bias lớp $a$) | `self.b[a]` | `(K,)` | điểm nền của lớp $a$ khi chưa nhìn ảnh |
| $s_{ia}=w_a^\top x^{(i)}+b_a$ | `logits[i, a]` | `(N, K)` | **hàng = ảnh, cột = lớp**; điểm thô (chưa chuẩn hoá) của ảnh $i$ cho lớp $a$ |
| $p_{ia}=P(Y=a\mid x^{(i)})$ | `probs[i, a]` | `(N, K)` | **mỗi hàng là một phân phối** trên $K$ lớp, tổng hàng $=1$ |
| $z_{ia}=\mathbb 1\{y^{(i)}=a\}$ | (không tạo tường minh) | `(N, K)` ảo | one-hot: mỗi hàng chỉ có một số 1 ở cột lớp đúng |
| $p_{ia}-z_{ia}$ | `diff` | `(N, K)` | **sai số dự đoán** của từng ảnh theo từng lớp |
| $\nabla_{w}J$ | `grad_W` | `(d, K)` | cùng shape với `W` (mỗi tham số một đạo hàm) |
| $\nabla_{b}J$ | `grad_b` | `(K,)` | cùng shape với `b` |
| $\lambda$ | `self.lam` | scalar | hệ số điều chuẩn L2 |
| $\eta$ (learning rate) | `self.lr` | scalar | bước nhảy |

> **Quy tắc vàng khi đọc shape:** *đạo hàm của một đại lượng luôn có cùng shape với chính đại lượng đó.* Vì vậy `grad_W` phải là `(d, K)` giống `W`, `grad_b` phải là `(K,)` giống `b`. Nếu code ra shape khác, chắc chắn có lỗi.

---

## 2. Pipeline tổng thể

### 2.1. Pipeline toán (một lần forward + backward trên một batch)

```
  ẢNH (batch)         ĐIỂM THÔ            XÁC SUẤT             LOSS
  X  (B×d)   ──►   logits = XW + b  ──►  P = softmax(logits) ──► J = CE(P, y) + (λ/2)‖W‖²
                    (B×K)                  (B×K)                  (scalar)
                                              │
                                              ▼
                                       D = (P − Z) / B          (B×K)   ← "sai số dự đoán"
                                              │
                         ┌────────────────────┴───────────────────┐
                         ▼                                        ▼
                 ∇W = Xᵀ D + λW                            ∇b = Σ_hàng D
                    (d×K)                                      (K,)
                         │                                        │
                         ▼                                        ▼
                 W ← W − η ∇W                              b ← b − η ∇b
```

### 2.2. Pipeline của cả thuật toán `fit`

```
khởi tạo W = 0 (d×K), b = 0 (K,)
│
└─ lặp epoch = 1 … max_epochs
     │
     ├─ xáo trộn chỉ số:  indices = permutation(N)
     │
     ├─ lặp theo batch (mỗi batch ≤ batch_size ảnh):
     │     idx   = indices[start : start+B]        ← chỉ số các ảnh trong batch
     │     (loss, ∇W, ∇b) = _loss_and_grad(X[idx], y[idx])
     │     W ← W − lr·∇W ;   b ← b − lr·∇b          ← CẬP NHẬT THAM SỐ
     │
     └─ cuối epoch: tính loss trên TOÀN BỘ dữ liệu, lưu vào loss_history
```

### 2.3. Pipeline dự đoán

```
X_new (M×d) ──►  logits = X_new W + b  (M×K) ──► argmax theo cột (axis=1) ──► chỉ số lớp (M,) ──► classes_[chỉ số] ──► nhãn dự đoán (M,)
```

---

## 3. Toán học nền tảng (trước khi đọc code)

Phần này tóm tắt và **dẫn xuất lại từng bước** những gì code sẽ dịch sang NumPy. Các kết quả này đều nằm trong phần *Softmax Regression* của note "Phân loại Sinh – Phân biệt".

### 3.1. Mô hình Softmax

Mỗi lớp $a$ có điểm affine $s_a(x)=w_a^\top x+b_a$. Hậu nghiệm được mô hình hoá bởi

$$
p_a(x)=P(Y=a\mid X=x)=\frac{e^{s_a(x)}}{\sum_{l=1}^{K}e^{s_l(x)}}.
$$

Với cả $N$ ảnh, gom thành ma trận: $S=XW+\mathbf 1 b^\top\in\mathbb R^{N\times K}$ (mỗi hàng cộng thêm $b^\top$). Phép softmax áp dụng **trên từng hàng** của $S$ cho ra $P\in\mathbb R^{N\times K}$, mỗi hàng thuộc đơn hình $\Delta_K$ (các phần tử dương, tổng $=1$).

### 3.2. Softmax bất biến khi trừ một hằng số (cơ sở của "mẹo ổn định số")

Với mọi hằng số $m$ (có thể phụ thuộc ảnh $i$ nhưng không phụ thuộc lớp $a$):

$$
\frac{e^{s_a-m}}{\sum_l e^{s_l-m}}=\frac{e^{-m}e^{s_a}}{e^{-m}\sum_le^{s_l}}=\frac{e^{s_a}}{\sum_le^{s_l}}.
$$

Đây chính là *Tính Bất biến* trong note (cộng cùng một vector vào mọi $\beta_y$), áp dụng ở mức điểm thay vì ở mức tham số. Ta chọn $m_i=\max_a s_{ia}$ để mọi số mũ $s_{ia}-m_i\le 0$, nên $e^{(\cdot)}\in(0,1]$ và **không bao giờ tràn số** (`exp(1000)` = `inf`, nhưng `exp(0)=1`).

### 3.3. Hàm mất mát: Cross-Entropy đa lớp

**Ý tưởng "phân phối nhãn vs phân phối dự đoán".** Nhãn thật của ảnh $i$ có thể xem là một phân phối *tất định* $\hat p_i=z_i=(z_{i1},\dots,z_{iK})$ — vector one-hot, có một số 1 tại lớp đúng. Mô hình dự đoán phân phối $P_i=(p_{i1},\dots,p_{iK})$. Ta muốn $P_i$ gần $\hat p_i$, đo bằng KL:

$$
\mathrm{KL}(\hat p_i\|P_i)=H(\hat p_i,P_i)-H(\hat p_i,\hat p_i),\qquad H(\hat p_i,P_i)=-\sum_{a=1}^{K}z_{ia}\log p_{ia}.
$$

Vì $\hat p_i$ là one-hot nên $H(\hat p_i,\hat p_i)=-\sum_a z_{ia}\log z_{ia}=0$ (quy ước $0\log0=0$, $1\log1=0$). Do đó

$$
\mathrm{KL}(\hat p_i\|P_i)=H(\hat p_i,P_i)=-\sum_a z_{ia}\log p_{ia}=-\log p_{i,y^{(i)}},
$$

vì trong tổng chỉ còn đúng số hạng $a=y^{(i)}$ (nơi $z_{ia}=1$). Trung bình trên $N$ ảnh:

$$
J_{\text{CE}}=-\frac1N\sum_{i=1}^N\sum_{a=1}^Kz_{ia}\log p_{ia}=-\frac1N\sum_{i=1}^N\log p_{i,y^{(i)}}.
$$

Đây cũng chính là *âm log-likelihood có điều kiện trung bình* (Conditional MLE): cực tiểu $J_{\text{CE}}$ ⇔ cực đại xác suất mô hình gán cho nhãn đúng.

**Dạng log-sum-exp.** Thay $\log p_{ia}=s_{ia}-\log\sum_l e^{s_{il}}$ và dùng $\sum_az_{ia}=1$:

$$
-\sum_a z_{ia}\log p_{ia}=-\sum_a z_{ia}s_{ia}+\log\sum_le^{s_{il}}\underbrace{\sum_a z_{ia}}_{=1}=\log\sum_le^{s_{il}}-s_{i,y^{(i)}}.
$$

Vậy

$$
\boxed{J_{\text{CE}}=\frac1N\sum_{i=1}^N\Big[\underbrace{\log\sum_{l}e^{s_{il}}}_{\text{LSE của hàng } i}-\underbrace{s_{i,y^{(i)}}}_{\text{điểm của lớp đúng}}\Big]}
$$

Dạng này **không bao giờ gọi $\log$ của một xác suất đã tính** (có thể bằng 0 do làm tròn) mà chỉ cần $\log$ của một tổng $\ge1$ (sau khi trừ max, xem 3.2) ⇒ an toàn. Đó là lý do code viết "tránh `log(0)`".

### 3.4. Điều chuẩn L2

Ta cộng phạt $\frac\lambda2\|W\|_F^2=\frac\lambda2\sum_{j,a}W_{ja}^2$ (**chỉ trên $W$, không trên $b$**):

$$
J(W,b)=J_{\text{CE}}+\frac\lambda2\sum_{j=1}^{d}\sum_{a=1}^{K}W_{ja}^2,\qquad \frac{\partial}{\partial W_{ja}}\Big(\frac\lambda2W_{ja}^2\Big)=\lambda W_{ja}.
$$

Hệ quả: $\nabla_W\big(\tfrac\lambda2\|W\|_F^2\big)=\lambda W$ (cùng shape `(d,K)`). Phạt này kéo trọng số về 0, chống overfit và làm Hessian cộng thêm $\lambda I$ trên phần $W$ ⇒ lồi *nghiêm ngặt theo $W$* (xem note, mục "Điều chuẩn cho Softmax").

### 3.5. Gradient — dẫn xuất đầy đủ từng bước

Đặt $J_i=A(s_i)-\sum_a z_{ia}s_{ia}$ với $A(s_i)=\log\sum_le^{s_{il}}$ (log-sum-exp).

**Bước 1 — đạo hàm theo điểm.** Theo bổ đề log-sum-exp: $\partial A/\partial s_{ia}=e^{s_{ia}}/\sum_le^{s_{il}}=p_{ia}$. Còn $\partial\big(\sum_bz_{ib}s_{ib}\big)/\partial s_{ia}=z_{ia}$. Suy ra

$$
\frac{\partial J_i}{\partial s_{ia}}=p_{ia}-z_{ia}.
$$

Nghĩa là: **đạo hàm của loss theo điểm thô = "xác suất dự đoán trừ one-hot"**.

**Bước 2 — chuỗi (chain rule) xuống tham số.** Vì $s_{ib}=w_b^\top x^{(i)}+b_b$ nên $\partial s_{ib}/\partial w_a=\mathbb 1\{a=b\}x^{(i)}$ và $\partial s_{ib}/\partial b_a=\mathbb 1\{a=b\}$. Do đó, trên từng mẫu,

$$
\nabla_{w_a}J_i=\sum_b\frac{\partial J_i}{\partial s_{ib}}\nabla_{w_a}s_{ib}=(p_{ia}-z_{ia})\,x^{(i)},\qquad
\frac{\partial J_i}{\partial b_a}=p_{ia}-z_{ia}.
$$

**Bước 3 — trung bình theo mẫu và cộng điều chuẩn.**

$$
\nabla_{w_a}J=\frac1N\sum_{i=1}^N(p_{ia}-z_{ia})\,x^{(i)}+\lambda w_a,\qquad
\frac{\partial J}{\partial b_a}=\frac1N\sum_{i=1}^N(p_{ia}-z_{ia}).
$$

**Bước 4 — viết dạng ma trận (chính là cái code dùng).** Đặt $D=\frac1N(P-Z)\in\mathbb R^{N\times K}$, tức $D_{ia}=\frac{p_{ia}-z_{ia}}N$. Phần tử $(j,a)$ của $X^\top D$:

$$
(X^\top D)_{ja}=\sum_{i=1}^NX_{ij}D_{ia}=\frac1N\sum_{i=1}^N(p_{ia}-z_{ia})\,x^{(i)}_j,
$$

đúng bằng thành phần $j$ của $\nabla_{w_a}J$ (phần dữ liệu). Vậy

$$
\boxed{\nabla_WJ=X^\top D+\lambda W\in\mathbb R^{d\times K},\qquad \nabla_bJ=\mathbf 1^\top D\in\mathbb R^{K}}
$$

với $\mathbf 1^\top D$ nghĩa là **cộng các hàng của $D$** (tổng theo $i$), kết quả có $K$ phần tử.

### 3.6. Cập nhật Gradient Descent (mini-batch SGD)

$$
W\leftarrow W-\eta\,\nabla_WJ_{\mathcal B},\qquad b\leftarrow b-\eta\,\nabla_bJ_{\mathcal B},
$$

trong đó $J_{\mathcal B}$ là loss tính chỉ trên một **mini-batch** $\mathcal B$ ($|\mathcal B|=B$ ảnh). Mỗi epoch xáo trộn dữ liệu rồi duyệt hết các batch; gradient batch là một **ước lượng không chệch** của gradient toàn tập (vì mỗi mẫu có cùng xác suất rơi vào batch), nhưng rẻ hơn và có nhiễu — nhiễu đó giúp thoát điểm yên ngựa và cập nhật nhanh hơn.

### 3.7. Dự đoán (MAP)

Quy tắc Bayes tối ưu dưới mất mát 0–1: chọn $\hat y=\arg\max_ap_a(x)$. Vì $e^{(\cdot)}$ tăng nghiêm ngặt và mẫu số chung không đổi theo $a$, $\arg\max_ap_a=\arg\max_as_a$. **Do đó lúc dự đoán không cần tính softmax**, chỉ cần `argmax` trên logits.

---

## 4. `__init__` — các siêu tham số

```python
def __init__(self, lr=0.1, max_epochs=20, batch_size=128, lam=1e-3, seed=42):
    self.lr = lr
    self.max_epochs = max_epochs
    self.batch_size = batch_size
    self.lam = lam
    self.seed = seed
```

| Biến | Vai trò toán học | Ảnh hưởng |
|---|---|---|
| `lr` ($\eta$) | bước nhảy trong $W\leftarrow W-\eta\nabla$ | quá lớn → loss dao động/phân kỳ; quá nhỏ → hội tụ chậm |
| `max_epochs` | số lần duyệt toàn bộ dữ liệu | điều kiện dừng duy nhất (không có early stopping) |
| `batch_size` ($B$) | kích thước mini-batch | $B$ nhỏ: nhiễu nhiều, nhiều bước/epoch; $B=N$: Gradient Descent thuần |
| `lam` ($\lambda$) | trọng số phạt L2 | lớn → $W$ bị ép nhỏ (underfit); $=0$ → không điều chuẩn |
| `seed` | hạt giống cho xáo trộn | để kết quả tái lập được |

**Cú pháp Python:** `self.x = x` gắn giá trị vào *thuộc tính của đối tượng* để các phương thức khác truy cập qua `self.x`. `__init__` chỉ lưu cấu hình; `W`, `b` **chưa** tồn tại cho đến khi gọi `fit` (ta không biết $d$ và $K$ trước khi thấy dữ liệu).

---

## 5. `_softmax` — từ điểm thô sang xác suất

### 5.1. Ý nghĩa và đối chiếu công thức

Công thức: $p_{ia}=\dfrac{e^{s_{ia}-m_i}}{\sum_le^{s_{il}-m_i}}$ với $m_i=\max_as_{ia}$ (mục 3.2).

```python
def _softmax(self, z):
    z = z - z.max(axis=1, keepdims=True)      # trừ max mỗi hàng
    exp_z = np.exp(z)                          # e^{s - m}
    return exp_z / exp_z.sum(axis=1, keepdims=True)   # chia tổng hàng
```

| Dòng code | Dịch sang toán | Shape vào → ra |
|---|---|---|
| `z.max(axis=1, keepdims=True)` | $m_i=\max_a s_{ia}$ | `(N,K)` → `(N,1)` |
| `z - (...)` | $s_{ia}-m_i$ | `(N,K)` − `(N,1)` → `(N,K)` (broadcast) |
| `np.exp(z)` | $e^{s_{ia}-m_i}$ áp dụng từng phần tử | `(N,K)` → `(N,K)` |
| `exp_z.sum(axis=1, keepdims=True)` | $\sum_le^{s_{il}-m_i}$ | `(N,K)` → `(N,1)` |
| `exp_z / (...)` | $p_{ia}$ | `(N,K)` ÷ `(N,1)` → `(N,K)` |

### 5.2. Hình minh hoạ: `axis=1` và `keepdims=True`

Ma trận `z` có **hàng = ảnh**, **cột = lớp** (ví dụ $N=3$, $K=4$):

```
                lớp 0   lớp 1   lớp 2   lớp 3
   ảnh 0   [    2.0     1.0     0.0    -1.0  ]      max → 2.0
   ảnh 1   [   -1.0     3.0     0.5     0.0  ]      max → 3.0
   ảnh 2   [    0.0     0.0     0.0     0.0  ]      max → 0.0
                ─────────────────────────────►
                  axis=1: "chạy dọc theo cột", mỗi hàng thu thành 1 số
```

- `axis=1` nghĩa là **thu gọn trục số 1 (trục cột)** — với mỗi hàng ta lấy max qua các cột. Kết quả `(N,)`.
- `keepdims=True` giữ trục đã thu gọn với độ dài 1 → shape `(N,1)` thay vì `(N,)`:

```
 z.max(axis=1)                    = [2.0, 3.0, 0.0]        shape (3,)    ← vector phẳng
 z.max(axis=1, keepdims=True)     = [[2.0],
                                     [3.0],                shape (3,1)   ← vector CỘT
                                     [0.0]]
```

**Vì sao cần `(N,1)`?** Quy tắc *broadcasting* của NumPy: khi trừ `(N,K) - (N,1)`, cột duy nhất được **sao chép ngang** $K$ lần, nên mỗi hàng bị trừ đúng max *của hàng đó*:

```
   (N×K)               (N×1)                 (N×K) kết quả
 [ 2.0  1.0  0.0 -1.0]   [2.0]        [ 0.0  -1.0  -2.0  -3.0]
 [-1.0  3.0  0.5  0.0] − [3.0]   =    [-4.0   0.0  -2.5  -3.0]
 [ 0.0  0.0  0.0  0.0]   [0.0]        [ 0.0   0.0   0.0   0.0]
                          └─ cột này được "dàn" thành K cột giống nhau
```

Nếu dùng `(N,)` thay vì `(N,1)`, NumPy sẽ căn hàng theo *cột* (đối chiếu `(N,K)` với `(N,)` → `(K,)` kỳ vọng) và hoặc báo lỗi hoặc trừ **sai** (sai ngữ nghĩa, rất khó phát hiện khi $N=K$). Đây là lý do `keepdims=True` quan trọng.

Sau `exp`, chia cho tổng hàng cũng broadcast tương tự → **mỗi hàng của kết quả có tổng bằng 1**:

```
 exp_z (N×K)                        tổng hàng (N×1)        probs (N×K)
 [1.00 0.37 0.14 0.05]  ──Σ──►     [1.56]      ──►       [0.64 0.24 0.09 0.03]   Σ = 1
 ...
```

### 5.3. Cú pháp Python/NumPy cần nhớ

- `z = z - ...` tạo mảng **mới** (không sửa mảng truyền vào). Đây là điều quan trọng: `logits` ở nơi gọi **không bị thay đổi** bởi `_softmax`.
- Hàm bắt đầu bằng dấu gạch dưới (`_softmax`) là quy ước "nội bộ", không phải API công khai.
- `/` giữa hai mảng là phép chia **từng phần tử** (element-wise), khác `@` là nhân ma trận.

---

## 6. `_cross_entropy` — loss từ logits

### 6.1. Đối chiếu công thức

Từ mục 3.3 và 3.2: dùng $\tilde s_{ia}=s_{ia}-m_i$,

$$
J_{\text{CE}}=\frac1N\sum_i\Big[\log\sum_le^{\tilde s_{il}}-\tilde s_{i,y^{(i)}}\Big].
$$

Phép trừ $m_i$ **triệt tiêu** giữa hai số hạng:
$\log\sum_le^{s_{il}-m_i}-(s_{i,y^{(i)}}-m_i)=\big(\log\sum_le^{s_{il}}-m_i\big)-s_{i,y^{(i)}}+m_i=\log\sum_le^{s_{il}}-s_{i,y^{(i)}}$.
Vậy kết quả đúng như công thức gốc nhưng tính toán ổn định.

```python
def _cross_entropy(self, logits, y):
    z = logits - logits.max(axis=1, keepdims=True)                        # (N,K)
    return np.mean(np.log(np.exp(z).sum(axis=1)) - z[np.arange(len(y)), y])
```

### 6.2. Dịch từng thành phần

| Biểu thức code | Toán | Shape |
|---|---|---|
| `np.exp(z)` | $e^{\tilde s_{il}}$ | `(N,K)` |
| `np.exp(z).sum(axis=1)` | $\sum_le^{\tilde s_{il}}$ (cộng các cột của mỗi hàng) | `(N,)` |
| `np.log(...)` | $\log\sum_le^{\tilde s_{il}}$ = LSE của hàng $i$ | `(N,)` |
| `np.arange(len(y))` | chỉ số hàng $0,1,\dots,N-1$ | `(N,)` |
| `z[np.arange(len(y)), y]` | $\tilde s_{i,y^{(i)}}$ — điểm của **lớp đúng** của mỗi ảnh | `(N,)` |
| `a - b` | $\text{LSE}_i-\tilde s_{i,y^{(i)}}$ = loss của từng ảnh $J_i$ | `(N,)` |
| `np.mean(...)` | $\frac1N\sum_iJ_i$ | scalar |

### 6.3. "Fancy indexing" `z[np.arange(N), y]` — chọn đúng một ô mỗi hàng

Đây là bước **tương đương với nhân one-hot rồi cộng** ($\sum_az_{ia}\tilde s_{ia}$) mà không phải dựng ma trận one-hot $N\times K$. Khi truyền **hai mảng chỉ số cùng độ dài**, NumPy ghép chúng **theo cặp** `(hàng, cột)`:

```
 hàng = [0, 1, 2]        y = [0, 2, 1]        →  lấy các ô (0,0), (1,2), (2,1)

              lớp 0   lớp 1   lớp 2   lớp 3
   ảnh 0  [  [0.0]    -1.0    -2.0    -3.0 ]    ← y[0]=0 : lấy 0.0
   ảnh 1  [  -4.0      0.0   [-2.5]   -3.0 ]    ← y[1]=2 : lấy -2.5
   ảnh 2  [   0.0    [0.0]    0.0     0.0 ]    ← y[2]=1 : lấy 0.0

   kết quả: [0.0, -2.5, 0.0]   shape (3,)
```

**Liên hệ với Bổ đề Gom nhóm trong note.** Note có: $\sum_{i}f_i(y^{(i)})=\sum_y\sum_i\mathbb 1\{y^{(i)}=y\}f_i(y)$. Ở đây $f_i(a)=\tilde s_{ia}$: vế trái là "lấy ô đúng lớp của mỗi hàng rồi cộng" (fancy indexing), vế phải là "nhân one-hot $z_{ia}$ rồi cộng theo $a$ rồi theo $i$". Hai cách *bằng nhau*; code chọn vế trái vì rẻ hơn ($O(N)$ thay vì $O(NK)$).

> **Điều kiện bắt buộc:** `y` phải là mảng **số nguyên** nằm trong $\{0,\dots,K-1\}$ vì nó được dùng *trực tiếp làm chỉ số cột*. Xem mục 11.

### 6.4. Ý nghĩa của từng số

- `np.log(np.exp(z).sum(axis=1))[i]` luôn $\ge 0$ vì tổng chứa số hạng $e^0=1$ (phần tử max sau khi trừ).
- `z[i, y_i]` $\le 0$ (vì đã trừ max). Nếu lớp đúng cũng là lớp max thì $\tilde s_{i,y_i}=0$, và $J_i=\log\sum_le^{\tilde s_{il}}\ge0$ nhỏ khi các lớp khác có điểm rất thấp ⇒ mô hình **chắc chắn và đúng** ⇒ loss ≈ 0.
- Nếu lớp đúng có điểm thấp hơn nhiều so với max, $-\tilde s_{i,y_i}$ lớn ⇒ loss lớn: **tự tin sai bị phạt nặng**.

---

## 7. `_loss_and_grad` — trái tim của thuật toán

### 7.1. Ý nghĩa

Một lần gọi làm đủ **forward** (tính điểm, xác suất, loss) và **backward** (tính gradient) trên một tập `X, y` (một mini-batch, hoặc toàn bộ dữ liệu).

Đối chiếu với mục 3: dòng 1–3 là $S\to P$; dòng 4–7 là $D=\frac1N(P-Z)$; dòng 8–9 là $\nabla_W,\nabla_b$; dòng cuối là $J$.

```python
def _loss_and_grad(self, X, y):
    N = len(X)                                           # (1)
    logits = X @ self.W + self.b                         # (2)
    probs = self._softmax(logits)                        # (3)
    diff = probs                                         # (4)
    diff[np.arange(N), y] -= 1.0                         # (5)
    diff /= N                                            # (6)
    grad_W = X.T @ diff + self.lam * self.W              # (7)
    grad_b = diff.sum(axis=0)                            # (8)
    loss = self._cross_entropy(logits, y) + 0.5 * self.lam * np.sum(self.W ** 2)  # (9)
    return loss, grad_W, grad_b
```

### 7.2. Dịch từng dòng

#### (1) `N = len(X)`
$N$ = số hàng của `X` = số ảnh **trong batch hiện tại** (không phải toàn bộ dữ liệu, trừ khi truyền cả `X`). `len` của mảng 2-D trả về số hàng (kích thước trục 0).

#### (2) `logits = X @ self.W + self.b`
$S=XW+\mathbf 1b^\top$.

```
        X            @         W          +      b       =      logits
     (N × d)               (d × K)             (K,)            (N × K)

   pixel 0 … d-1             lớp 0 … K-1                      lớp 0 … K-1
 ┌─────────────┐          ┌───────────────┐                 ┌───────────────┐
 │ ảnh 0 ─────►│          │ ▲             │                 │ s00 s01 … s0K │ ← điểm của ảnh 0
 │ ảnh 1       │    @     │ │ pixel j     │   (+ b dàn      │ s10 s11 … s1K │
 │  ⋮          │          │ ▼             │    xuống mọi    │  ⋮            │
 │ ảnh N-1     │          │ w_0 w_1 … w_K │    hàng)        │ s_{N-1,*}     │
 └─────────────┘          └───────────────┘                 └───────────────┘
```

Phần tử $(i,a)$: $S_{ia}=\sum_{j=1}^dX_{ij}W_{ja}+b_a$ — **tích vô hướng giữa ảnh $i$ (hàng của X) và cột $a$ của W (khuôn mẫu lớp $a$)** cộng bias. Đây đúng là $s_a(x^{(i)})=w_a^\top x^{(i)}+b_a$.

- **Hàng của `logits` = một ảnh; cột = một lớp.** `logits[i, a]` cao ⇒ ảnh $i$ "giống" khuôn mẫu lớp $a$.
- **Cú pháp:** `@` là nhân ma trận (khác `*` là nhân từng phần tử). Điều kiện shape trong: `(N,d) @ (d,K)` — hai chiều `d` phải khớp, kết quả `(N,K)`.
- **Broadcast `+ self.b`:** `(N,K) + (K,)` → NumPy coi `(K,)` như `(1,K)` rồi **sao chép xuống N hàng**, nên mọi ảnh cộng cùng một bias lớp. (Ở đây không cần `keepdims` vì chiều cuối khớp tự nhiên.)

#### (3) `probs = self._softmax(logits)`
$P=\text{softmax}_{\text{hàng}}(S)$, shape `(N,K)`. **Mỗi hàng là phân phối lớp của một ảnh**, `probs[i, a]` = $p_{ia}$.

#### (4) `diff = probs` — cẩn thận: đây **không phải sao chép**
Trong Python, phép gán `=` giữa các đối tượng mảng chỉ tạo **một tên thứ hai trỏ cùng một vùng nhớ** (alias):

```
   probs ─┐
          ├──►  [ vùng nhớ chứa ma trận N×K ]
   diff  ─┘
```

Hệ quả: dòng (5) và (6) sửa `diff` cũng chính là sửa `probs`. Điều này **an toàn ở đây** vì sau đó `probs` không còn được dùng, còn `logits` là mảng khác (xem 5.3) nên vẫn nguyên vẹn để tính cross-entropy ở dòng (9). Lợi ích: tiết kiệm bộ nhớ (không cấp phát thêm ma trận `N×K`). Nếu muốn an toàn, dùng `diff = probs.copy()`.

#### (5) `diff[np.arange(N), y] -= 1.0` — trừ ma trận one-hot $Z$
Toán: $D'=P-Z$ với $Z_{ia}=\mathbb 1\{y^{(i)}=a\}$. Chỉ **một ô mỗi hàng** (ô lớp đúng) bị trừ 1; các ô còn lại giữ nguyên $p_{ia}$ vì $z_{ia}=0$.

```
   probs (N×K)                     Z (ảo, one-hot)               diff = probs − Z
 [ 0.60 0.30 0.10 ]  y=0        [ 1  0  0 ]                  [ -0.40  0.30  0.10 ]
 [ 0.20 0.20 0.60 ]  y=2   −    [ 0  0  1 ]        =         [  0.20  0.20 -0.40 ]
 [ 0.25 0.50 0.25 ]  y=1        [ 0  1  0 ]                  [  0.25 -0.50  0.25 ]
                                                               ↑ ô lớp đúng luôn ÂM; ô lớp sai luôn DƯƠNG
```

- **Ý nghĩa** của `diff[i, a]` $=p_{ia}-z_{ia}$: *sai số dự đoán của ảnh $i$ về lớp $a$*.
  - Lớp đúng $a=y_i$: $p-1\in(-1,0)$ — mô hình **dự đoán thiếu**, cần *tăng* điểm lớp này.
  - Lớp sai: $p>0$ — mô hình **dự đoán thừa**, cần *giảm* điểm lớp này.
- **Tính chất quan trọng:** mỗi hàng của $P-Z$ có tổng $=\sum_ap_{ia}-\sum_az_{ia}=1-1=0$.
- **Cú pháp:** `A[rows, cols] -= 1.0` là *gán tăng theo chỉ số cặp* tại các ô $(i,y_i)$, sửa **tại chỗ** (in-place). Không có vòng lặp Python — NumPy làm trong C. Vì mỗi hàng chỉ xuất hiện một lần trong `np.arange(N)`, không có xung đột chỉ số trùng.

#### (6) `diff /= N` — chia trung bình
$D=\frac1N(P-Z)$. `/=` là chia tại chỗ. Bước này đưa hệ số $\frac1N$ của *trung bình theo mẫu* (mục 3.5, bước 3) vào ma trận sai số, để cả `grad_W` lẫn `grad_b` tự động đúng hệ số mà không cần chia lại.

```
 diff sau dòng (6): mỗi phần tử = (p_ia − z_ia) / N        shape (N,K)
```

#### (7) `grad_W = X.T @ diff + self.lam * self.W`
$\nabla_WJ=X^\top D+\lambda W$.

```
      Xᵀ            @        D        =      grad_W (phần dữ liệu)
    (d × N)               (N × K)              (d × K)

   ảnh 0 … N-1             lớp 0…K-1            lớp 0 … K-1
 ┌────────────┐          ┌───────────┐         ┌──────────────┐
 │ pixel 0  ─►│          │ ▲         │         │ g(0,0) …     │
 │ pixel 1    │    @     │ │ ảnh i   │    =    │  ⋮           │  hàng j = pixel j
 │  ⋮         │          │ ▼         │         │ g(j,a) …     │  cột a  = lớp a
 │ pixel d-1  │          └───────────┘         └──────────────┘
 └────────────┘
```

Phần tử $(j,a)$ là tổng **dọc theo $N$ ảnh** (đây chính là chiều "gom" bị cộng lại):

$$
\text{grad\_W}[j,a]=\underbrace{\sum_{i=1}^N X_{ij}\,\frac{p_{ia}-z_{ia}}N}_{\text{phần dữ liệu}}+\lambda W_{ja}.
$$

**Đọc ý nghĩa:** pixel $j$ của ảnh $i$ có giá trị $X_{ij}$ (sáng/tối); sai số ảnh $i$ ở lớp $a$ là $(p_{ia}-z_{ia})/N$. Tích $X_{ij}\cdot\text{sai số}$ cho biết "pixel $j$ sáng ở ảnh mà mô hình đang dự đoán thừa/thiếu lớp $a$ bao nhiêu". Cộng qua mọi ảnh:
- Nếu pixel $j$ thường sáng ở các ảnh mô hình **dự đoán thừa lớp $a$** (sai số dương) ⇒ gradient dương ⇒ bước `W -= lr*grad` **giảm** $W_{ja}$ (ảnh sáng pixel $j$ sẽ ít điểm lớp $a$ hơn).
- Nếu pixel $j$ sáng ở các ảnh **thật sự thuộc lớp $a$ nhưng dự đoán thiếu** (sai số âm) ⇒ gradient âm ⇒ $W_{ja}$ **tăng**.

Đây là cách khuôn mẫu $w_a$ "học" hình dạng chữ số $a$.

Phần `self.lam * self.W`: nhân vô hướng với toàn ma trận (`(d,K)`, từng phần tử), cộng vào kết quả cùng shape `(d,K)` ⇒ cùng shape nên cộng được.

- **Cú pháp `X.T`:** chuyển vị (đảo trục 0 và trục 1), `(N,d)` → `(d,N)`, không sao chép dữ liệu (là một "view").

#### (8) `grad_b = diff.sum(axis=0)`
$\nabla_bJ=\mathbf 1^\top D$: cộng **qua các hàng** (`axis=0` = thu gọn trục 0, trục ảnh), còn lại `(K,)`.

```
        diff (N×K)                              grad_b (K,)
   ảnh 0 [ d00  d01  d02 ]
   ảnh 1 [ d10  d11  d12 ]      Σ theo hàng     [ Σ_i d_i0 ,  Σ_i d_i1 ,  Σ_i d_i2 ]
   ảnh 2 [ d20  d21  d22 ]   ───────────────►    mỗi phần tử = tổng sai số của MỘT LỚP
          axis=0: "chạy dọc xuống các hàng"
```

So sánh `axis=1` (ở softmax, gom qua lớp, được `(N,)`) với `axis=0` (ở đây, gom qua ảnh, được `(K,)`): **trục nào bị thu gọn thì mất đi khỏi shape.** Bias không điều chuẩn nên không có `lam * b`.

> **Vì sao `grad_b` là tổng sai số?** Vì bias là một "đặc trưng hằng số $=1$" cho mọi ảnh. Trong mô hình mở rộng $\widetilde x=(1,x)$, cột của 1 trong $\widetilde X$ nhân với $D$ chính là tổng các hàng của $D$ — khớp với note: $\partial J/\partial b_a=\frac1m\sum_i(p_{ia}-z_{ia})$.

#### (9) `loss = CE + 0.5 * lam * np.sum(W**2)`
- `self._cross_entropy(logits, y)` — số hạng $J_{\text{CE}}$ (scalar).
- `self.W ** 2` — bình phương **từng phần tử** (không phải bình phương ma trận); `np.sum(...)` cộng **tất cả** phần tử ⇒ $\|W\|_F^2$ (scalar).
- Hệ số `0.5` để khi đạo hàm, $\frac12\cdot2=1$ ⇒ gradient là $\lambda W$ gọn (khớp dòng (7)).
- Loss này chỉ để **theo dõi**; việc cập nhật dùng `grad_W`, `grad_b`.

> **Vì sao dòng (9) vẫn dùng được `logits`** sau khi dòng (5)–(6) sửa `probs`? Vì `_softmax` trả về mảng mới (xem 5.3); `logits` không bị đụng tới.

### 7.3. Tóm tắt bảng shape trong `_loss_and_grad` (batch $B$ ảnh)

| Biến | Shape | Ý nghĩa hàng / cột |
|---|---|---|
| `X` | `(B, d)` | hàng = ảnh, cột = pixel |
| `y` | `(B,)` | nhãn nguyên của từng ảnh |
| `logits` | `(B, K)` | hàng = ảnh, cột = điểm lớp |
| `probs`/`diff` | `(B, K)` | hàng = phân phối lớp / sai số của ảnh |
| `grad_W` | `(d, K)` | hàng = pixel, cột = lớp (cùng `W`) |
| `grad_b` | `(K,)` | một số cho mỗi lớp |
| `loss` | scalar | loss trung bình batch + phạt L2 |

---

## 8. `fit` — vòng huấn luyện và cách tham số được cập nhật

### 8.1. Khởi tạo

```python
rng = np.random.default_rng(self.seed)
N, d = X.shape
self.classes_ = np.unique(y)
K = len(self.classes_)
self.W = np.zeros((d, K), dtype=np.float64)
self.b = np.zeros(K, dtype=np.float64)
self.loss_history = []
```

| Dòng | Giải thích |
|---|---|
| `rng = np.random.default_rng(seed)` | tạo bộ sinh ngẫu nhiên có hạt giống cố định ⇒ lặp lại được kết quả |
| `N, d = X.shape` | *tuple unpacking*: `X.shape` là `(N, d)`, gán lần lượt vào hai biến |
| `self.classes_ = np.unique(y)` | các nhãn khác nhau, đã sắp xếp tăng dần; ví dụ `[0,1,…,9]` |
| `K = len(self.classes_)` | số lớp |
| `np.zeros((d, K))` | $W=0$; bias $b=0$ |
| `self.loss_history = []` | danh sách rỗng để ghi loss sau mỗi epoch |

Quy ước `classes_` có dấu gạch dưới **cuối** (theo phong cách scikit-learn): thuộc tính *được học từ dữ liệu khi `fit`*.

**Vì sao khởi tạo bằng 0 được?** Với mạng nhiều tầng, khởi tạo 0 làm các nơ-ron đối xứng (không phá được đối xứng). Nhưng Softmax Regression là **một tầng, mục tiêu lồi** nên khởi tạo 0 vẫn hội tụ. Tại $W=0,b=0$: mọi logits $=0$ ⇒ `probs` đều $=1/K$ ⇒

$$
J_{\text{CE}}=\log K\quad(\text{với }K=10:\ \log10\approx2.3026).
$$

Đây là **mốc kiểm tra**: loss ở epoch đầu phải bắt đầu quanh $\approx2.30$ rồi giảm; nếu không, có lỗi.

### 8.2. Vòng lặp epoch và mini-batch

```python
for _ in range(self.max_epochs):
    indices = rng.permutation(N)
    for start in range(0, N, self.batch_size):
        idx = indices[start:start + self.batch_size]
        _, grad_W, grad_b = self._loss_and_grad(X[idx], y[idx])
        self.W -= self.lr * grad_W
        self.b -= self.lr * grad_b

    loss, _, _ = self._loss_and_grad(X, y)
    self.loss_history.append(float(loss))
return self
```

**Hình minh hoạ cách chia batch** ($N=10$, `batch_size=4`):

```
 indices = rng.permutation(10) = [7, 2, 9, 0, 5, 3, 8, 1, 6, 4]     (đã xáo trộn)

 start=0 : idx = indices[0:4]  = [7, 2, 9, 0]        ← batch 1 (4 ảnh)
 start=4 : idx = indices[4:8]  = [5, 3, 8, 1]        ← batch 2 (4 ảnh)
 start=8 : idx = indices[8:12] = [6, 4]              ← batch 3 (chỉ 2 ảnh: phần dư)
```

`range(0, N, batch_size)` sinh $0,B,2B,\dots$; lát cắt `indices[start:start+B]` tự động **cắt ngắn** ở cuối nên batch cuối có thể nhỏ hơn $B$ (không báo lỗi). Vì `_loss_and_grad` chia cho `N = len(X)` của *chính batch đó*, mỗi gradient luôn là trung bình đúng, kể cả batch cuối nhỏ.

| Dòng | Giải thích |
|---|---|
| `for _ in range(...)` | `_` là biến "bỏ đi" (không dùng giá trị epoch) |
| `rng.permutation(N)` | hoán vị ngẫu nhiên $\{0,\dots,N-1\}$ — **xáo thứ tự ảnh mỗi epoch** để các batch khác nhau và gradient không bị lệch theo thứ tự dữ liệu |
| `X[idx]` | *fancy indexing theo hàng*: lấy các hàng có chỉ số trong `idx`, ra **bản sao** `(B, d)` |
| `y[idx]` | tương tự, ra `(B,)` |
| `_, grad_W, grad_b = ...` | *tuple unpacking*; `_` bỏ loss (trong vòng huấn luyện không cần) |
| `self.W -= self.lr * grad_W` | $W\leftarrow W-\eta\nabla_W$ (tại chỗ, `(d,K)`) |
| `self.b -= self.lr * grad_b` | $b\leftarrow b-\eta\nabla_b$ (tại chỗ, `(K,)`) |

**Hình minh hoạ chọn hàng bằng `X[idx]`:**

```
        X (N×d)                         idx = [2, 0]                  X[idx] (2×d)
  hàng 0  [ ảnh 0 ]                                                 [ ảnh 2 ]   ← hàng 0 mới
  hàng 1  [ ảnh 1 ]        ──── lấy hàng 2 rồi hàng 0 ────►         [ ảnh 0 ]   ← hàng 1 mới
  hàng 2  [ ảnh 2 ]
```

**Cập nhật gộp L2 và gradient — "weight decay".** Thay `grad_W = G + λW` vào:

$$
W\leftarrow W-\eta(G+\lambda W)=(1-\eta\lambda)W-\eta G,
$$

tức mỗi bước **co** $W$ nhẹ một hệ số $(1-\eta\lambda)$ (nên điều chuẩn L2 còn gọi là *weight decay*), rồi đi ngược gradient dữ liệu.

> **Chú ý:** phạt $\lambda W$ được cộng **mỗi mini-batch**, nên mục tiêu thực tế là $J_{\mathcal B}+\frac\lambda2\|W\|^2$ trên từng batch — vẫn đúng kỳ vọng so với $J+\frac\lambda2\|W\|^2$ toàn tập.

### 8.3. Ghi loss cuối epoch

```python
loss, _, _ = self._loss_and_grad(X, y)
self.loss_history.append(float(loss))
```

Gọi lại với **toàn bộ** `X, y` để thu loss ổn định (không nhiễu như loss của một batch). `float(...)` ép `np.float64` thành `float` thuần của Python (để lưu/in/vẽ biểu đồ gọn). `return self` cho phép viết nối chuỗi: `SoftmaxRegression().fit(X, y).predict(X_test)`.

> **Lưu ý hiệu năng:** dòng này cũng tính `grad_W, grad_b` cho toàn tập (`X.T @ diff` tốn $O(NdK)$) rồi bỏ đi. Nếu muốn nhanh hơn, tách riêng hàm chỉ tính loss.

### 8.4. Trực quan hoá một epoch

```
 dữ liệu N ảnh ──xáo──► [ batch 1 | batch 2 | … | batch cuối (có thể nhỏ) ]
                          │          │                │
                          ▼          ▼                ▼
                       cập nhật   cập nhật         cập nhật       (mỗi mũi tên = 1 lần W,b thay đổi)
                          └──────────┴──── … ────────┘
                                           │
                                           ▼
                          đo loss trên toàn tập → loss_history
```

Số lần cập nhật mỗi epoch $=\lceil N/B\rceil$. Ví dụ $N=60000,B=128$ ⇒ 469 cập nhật/epoch.

---

## 9. `predict`

```python
def predict(self, X):
    logits = X @ self.W + self.b
    return self.classes_[np.argmax(logits, axis=1)]
```

| Dòng | Toán | Shape |
|---|---|---|
| `X @ self.W + self.b` | $S=XW+\mathbf 1b^\top$ | `(M,d)@(d,K)+(K,)` → `(M,K)` |
| `np.argmax(logits, axis=1)` | $\hat a_i=\arg\max_as_{ia}$ (chỉ số cột lớn nhất mỗi hàng) | `(M,)` |
| `self.classes_[...]` | đổi *chỉ số cột* thành *nhãn thật* | `(M,)` |

```
 logits (M×K)                 argmax theo hàng       classes_ = [0,1,2,…,9]
 [ 0.1  2.3  0.5 … ]  ──►          1            ──►  classes_[1] = 1
 [ 1.9  0.2  0.0 … ]  ──►          0            ──►  classes_[0] = 0
```

- **Không softmax** vì chỉ cần thứ tự (mục 3.7): softmax là hàm tăng trên từng điểm của hàng nên không đổi vị trí lớn nhất; bỏ đi tiết kiệm $O(MK)$.
- `classes_[chỉ_số]` là fancy indexing 1-D: mảng chỉ số `(M,)` lấy các phần tử tương ứng của `classes_`.
- Muốn **xác suất** (ví dụ để hiển thị độ tự tin), gọi `self._softmax(logits)`.

---

## 10. Ví dụ số tay tính được (kiểm chứng toàn bộ pipeline)

Lấy $N=2$ ảnh, $d=2$ pixel, $K=3$ lớp. Giả sử **ngay lúc này** logits đã cho là (để việc tính tay đơn giản, không cần $W$):

```
 X = [[1, 2],          y = [0, 2]
      [3, 0]]

 logits = [[2, 1, 0],       (ảnh 0)
           [0, 0, 0]]       (ảnh 1)
```

**Bước 1 — softmax từng hàng.**
Hàng 0: $e^2=7.389,\ e^1=2.718,\ e^0=1$, tổng $=11.107$ ⇒ $p_0=[0.6652,\ 0.2447,\ 0.0900]$.
Hàng 1: tất cả bằng nhau ⇒ $p_1=[0.3333,\ 0.3333,\ 0.3333]$.

**Bước 2 — cross-entropy.**
$J_0=-\log p_{0,0}=-\log0.6652=0.4076$ (lớp đúng $y_0=0$).
$J_1=-\log p_{1,2}=-\log\frac13=1.0986$ (lớp đúng $y_1=2$).
$J_{\text{CE}}=(0.4076+1.0986)/2=\mathbf{0.7531}$.
(Kiểm tra bằng dạng LSE: hàng 0 có $\log11.107-2=2.4076-2=0.4076$ ✓.)

**Bước 3 — `diff = probs − one-hot`, chia $N=2$.**

```
 P − Z :  [ 0.6652−1   0.2447   0.0900 ]   = [ −0.3348   0.2447   0.0900 ]
          [ 0.3333     0.3333   0.3333−1 ] = [  0.3333   0.3333  −0.6667 ]

 D = (P−Z)/2 :  [ −0.1674   0.1224   0.0450 ]
                [  0.1667   0.1667  −0.3333 ]
```

(Mỗi hàng của $P-Z$ có tổng $\approx0$ ✓.)

**Bước 4 — `grad_b = diff.sum(axis=0)`** (cộng hai hàng):
$[-0.1674+0.1667,\ 0.1224+0.1667,\ 0.0450-0.3333]=[-0.0007,\ 0.2890,\ -0.2883]$ (tổng các phần tử $\approx0$).

**Bước 5 — `grad_W = X.T @ diff`** (bỏ qua $\lambda W$ vì $W=0$):

```
 Xᵀ = [[1, 3],        D = [[−0.1674  0.1224  0.0450],
       [2, 0]]             [ 0.1667  0.1667 −0.3333]]

 hàng 0 (pixel 0) = 1·D₀ + 3·D₁ = [−0.1674+0.5000,  0.1224+0.5000,  0.0450−1.0000] = [ 0.3326,  0.6224, −0.9550]
 hàng 1 (pixel 1) = 2·D₀ + 0·D₁ = [−0.3348,  0.2447,  0.0900]
```

$\Rightarrow$ `grad_W` $=\begin{bmatrix}0.3326&0.6224&-0.9550\\-0.3348&0.2447&0.0900\end{bmatrix}\in\mathbb R^{2\times3}$ (shape `(d,K)` ✓).

**Đọc kết quả:** cột 2 (lớp 2) của pixel 0 có gradient $-0.955$ rất âm vì ảnh 1 có pixel 0 $=3$ (sáng) và lớp thật là 2 nhưng mô hình dự đoán thiếu ⇒ `W -= lr*grad` sẽ **tăng mạnh** $W_{0,2}$, đúng ý nghĩa "pixel 0 sáng gợi ý lớp 2".

**Bước 6 — cập nhật với `lr = 0.1`** (từ $W=0,b=0$): $W\leftarrow-0.1\times\text{grad\_W}$, ví dụ $W_{0,2}=+0.0955$; $b\leftarrow-0.1\times[-0.0007,0.2890,-0.2883]=[0.00007,-0.0289,0.0288]$.

> Bạn có thể tái lập các con số này bằng cách tạo `model.W = np.zeros((2,3)); model.b = np.zeros(3); model.lam = 0` rồi gọi `_loss_and_grad` với `X` và `y` ở trên (nhưng khi đó logits sẽ là 0 chứ không phải bảng trên; muốn đúng bảng, đặt `W`, `b` sao cho `X@W+b` ra đúng logits đó, hoặc kiểm bằng gradient check ở dưới).

### Gradient check (kiểm chứng gradient bằng đạo hàm số)

```python
import numpy as np

rng = np.random.default_rng(0)
N, d, K = 6, 4, 3
X = rng.normal(size=(N, d))
y = rng.integers(0, K, size=N)

m = SoftmaxRegression(lam=1e-2)
m.W = rng.normal(size=(d, K)) * 0.1
m.b = rng.normal(size=K) * 0.1

loss, gW, gb = m._loss_and_grad(X, y)

# đạo hàm số cho một ô W[j,a]
eps, j, a = 1e-6, 1, 2
m.W[j, a] += eps;  lp, _, _ = m._loss_and_grad(X, y)
m.W[j, a] -= 2*eps; lm, _, _ = m._loss_and_grad(X, y)
m.W[j, a] += eps                       # trả lại giá trị cũ
print((lp - lm) / (2*eps), gW[j, a])   # hai số phải gần như bằng nhau
```

Công thức $\frac{f(\theta+\varepsilon)-f(\theta-\varepsilon)}{2\varepsilon}$ là xấp xỉ đạo hàm "sai phân trung tâm"; nếu khớp tới ~6–8 chữ số thì dòng (5)–(8) cài đặt đúng.

---

## 11. Các điểm cần lưu ý ("bẫy") khi dùng code

1. **Nhãn phải là số nguyên $0..K-1$.** `z[np.arange(N), y]` và `diff[np.arange(N), y]` dùng `y` làm *chỉ số cột trực tiếp*. `classes_` chỉ dùng để đổi ngược ở `predict`. Nếu nhãn là `{1,…,10}` hoặc chuỗi, sẽ lỗi hoặc sai. Cách an toàn: `classes, y_idx = np.unique(y, return_inverse=True)` rồi huấn luyện với `y_idx`.
2. **`y` phải kiểu int.** Nếu `y` là float, NumPy báo lỗi khi dùng làm chỉ số.
3. **Alias `diff = probs`.** Chạy đúng nhưng sửa tại chỗ; tránh dùng lại `probs` sau đó (mục 7.2 dòng 4).
4. **Chuẩn hoá đặc trưng.** Với ảnh MNIST nên chia pixel cho 255 (về $[0,1]$). Pixel $0..255$ làm logits rất lớn ⇒ gradient lớn ⇒ cần `lr` rất nhỏ hoặc phân kỳ.
5. **Chỉ $W$ bị điều chuẩn, $b$ thì không.** Note có đề cập hai phiên bản ($J+\frac\lambda2\|w\|^2$ và $J+\frac\lambda2\|\beta\|^2$ toàn bộ). Code dùng phiên bản "chỉ $W$". Với Softmax còn có tính không nhận dạng (cộng cùng vector vào mọi lớp): $W$ được điều chuẩn nên hướng đó trong $W$ bị loại; riêng hướng "cộng cùng hằng số vào mọi $b_a$" không bị phạt nhưng vô hại vì không đổi xác suất.
6. **Tổng các cột luôn bằng 0 (hệ quả thú vị).** Mỗi hàng của $P-Z$ có tổng $0$ nên $\sum_a\text{grad\_b}[a]=0$ và phần dữ liệu của $\sum_a\text{grad\_W}[j,a]=0$; vì khởi tạo $W=0,b=0$, **tổng theo lớp của $b$ và của mỗi hàng $W$ luôn giữ bằng 0** trong suốt huấn luyện (điều chuẩn chỉ co đều nên không phá tính chất này). Nghĩa là các tham số "trôi" trong không gian trực giao với hướng bất biến — nghiệm duy nhất, đẹp.
7. **Batch cuối nhỏ hơn.** Vẫn đúng vì chia theo `len(X)` của batch đó (mục 8.2).
8. **Loss theo dõi gồm cả số hạng L2**, nên giá trị cuối không phải cross-entropy thuần. Muốn CE thuần, gọi `self._cross_entropy(logits, y)` riêng.
9. **Độ phức tạp một batch:** $O(BdK)$ cho `X @ W` và $O(BdK)$ cho `X.T @ diff`. Bộ nhớ chính: `logits/probs/diff` $B\times K$, `grad_W` $d\times K$.
10. **Không có tiêu chí dừng theo loss**; chỉ dừng khi hết `max_epochs`. Nên nhìn `loss_history` để biết đã hội tụ chưa.

---

## 12. Cách dùng và bảng tóm tắt

### 12.1. Ví dụ sử dụng

```python
import numpy as np
# Giả sử X_train: (60000, 784) đã chia 255, y_train: (60000,) kiểu int 0..9
model = SoftmaxRegression(lr=0.1, max_epochs=20, batch_size=128, lam=1e-3, seed=42)
model.fit(X_train, y_train)

print(model.loss_history[:3])          # kỳ vọng bắt đầu gần log(10) ≈ 2.30 rồi giảm
print(model.W.shape, model.b.shape)    # (784, 10) (10,)

y_pred = model.predict(X_test)         # (M,)
acc = np.mean(y_pred == y_test)        # so sánh từng phần tử, lấy trung bình của True/False
print(acc)
```

- `model.W[:, a].reshape(28, 28)` cho phép **vẽ khuôn mẫu pixel của lớp $a$** thành ảnh $28\times28$ (cột $a$ của `W` = khuôn mẫu lớp $a$).
- `np.mean(y_pred == y_test)`: so sánh từng phần tử cho mảng bool, `mean` coi True=1, False=0 ⇒ độ chính xác.

### 12.2. Bảng "một dòng code = một dòng toán"

| Code | Toán |
|---|---|
| `X @ self.W + self.b` | $S=XW+\mathbf 1b^\top$ |
| `z - z.max(axis=1, keepdims=True)` | $s_{ia}\mapsto s_{ia}-\max_{l}s_{il}$ (softmax bất biến) |
| `exp_z / exp_z.sum(axis=1, keepdims=True)` | $p_{ia}=e^{s_{ia}}/\sum_le^{s_{il}}$ |
| `np.log(np.exp(z).sum(axis=1))` | $\log\sum_le^{s_{il}}$ (LSE) |
| `z[np.arange(N), y]` | $s_{i,y^{(i)}}=\sum_az_{ia}s_{ia}$ (gom nhóm one-hot) |
| `np.mean(LSE - z[...])` | $J_{\text{CE}}=\frac1N\sum_i[\text{LSE}_i-s_{i,y_i}]$ |
| `diff[np.arange(N), y] -= 1.0` | $P\mapsto P-Z$ |
| `diff /= N` | $D=\frac1N(P-Z)$ |
| `X.T @ diff` | $(X^\top D)_{ja}=\sum_iX_{ij}D_{ia}$ |
| `+ self.lam * self.W` | $+\lambda W$ (đạo hàm của $\frac\lambda2\|W\|_F^2$) |
| `diff.sum(axis=0)` | $\mathbf 1^\top D$ (cộng theo ảnh) |
| `0.5 * lam * np.sum(W ** 2)` | $\frac\lambda2\|W\|_F^2$ |
| `self.W -= self.lr * grad_W` | $W\leftarrow W-\eta\nabla_WJ$ |
| `rng.permutation(N)` + cắt lát | chọn mini-batch ngẫu nhiên không lặp |
| `np.argmax(logits, axis=1)` | $\hat y=\arg\max_as_a(x)$ (MAP) |

### 12.3. Quy tắc nhớ về trục (`axis`)

| Thao tác | `axis` | Trục bị thu gọn | Shape `(N,K)` → | Ý nghĩa trong code này |
|---|---|---|---|---|
| `.max/.sum(axis=1)` | 1 | cột (lớp) | `(N,)` | xử lý **từng ảnh** (softmax, LSE) |
| `.sum(axis=0)` | 0 | hàng (ảnh) | `(K,)` | gom **qua các ảnh** (gradient của bias) |
| `argmax(axis=1)` | 1 | cột (lớp) | `(N,)` | chọn **lớp tốt nhất cho từng ảnh** |

> Ghi nhớ: *"`axis=k` nghĩa là xoá trục $k$ khỏi shape"*. Hãy luôn tự hỏi: **ta muốn gom thông tin qua cái gì?** Qua các lớp (để chuẩn hoá phân phối mỗi ảnh) ⇒ `axis=1`; qua các ảnh (để tổng hợp tín hiệu học cho mỗi tham số) ⇒ `axis=0`, hoặc nhân `Xᵀ @ …`.