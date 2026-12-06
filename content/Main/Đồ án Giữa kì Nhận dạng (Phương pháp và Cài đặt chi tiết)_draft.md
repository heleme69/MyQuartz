
# Phương pháp và Cài đặt

> [!abstract] Tổng quan
> Báo cáo cài đặt 4 bộ phân lớp cho MNIST ($d = 784$ đặc trưng, $K = 10$ lớp): **Multinomial Naïve Bayes** (mô hình xác suất), **Softmax Regression** (phân lớp tuyến tính huấn luyện bằng Gradient Descent), **MLP** (lan truyền ngược tự viết, PyTorch chỉ làm khung) và **Random Forest** (ensemble theo Bagging). Mỗi phương pháp gồm: công thức → sơ đồ luồng → mã nguồn có chú thích.

|Phương pháp|Tệp|Tham số được học|Siêu tham số mặc định|
|---|---|---|---|
|Multinomial Naïve Bayes|`naive_bayes.py`|$P(C_k)$, $\mu_k$|$\alpha = 0.01$|
|Softmax Regression|`softmax_regression.py`|$W \in \mathbb{R}^{d \times K}$, $b$|$\eta = 0.1$, 20 epoch, batch 128, $\lambda = 10^{-3}$|
|MLP|`mlp.py`|$W^{(l)}$, $b^{(l)}$|[128, 64], $\eta = 0.05$, $\mu = 0.9$, 15 epoch, batch 128|
|Random Forest|`ensemble.py`|$T$ cây quyết định|$T = 50$, `max_depth` = 15, $m = \sqrt{d}$|

---

## 1. Multinomial Naïve Bayes

### 1.1. Cơ sở lý thuyết

> [!info] Giả định Độc lập & Quy tắc Quyết định MAP
> Mẫu ảnh $x \in \mathbb{R}^{784}$ ($28 \times 28$), nhãn $C_k \in \{0, \dots, 9\}$. Giả định các pixel độc lập có điều kiện theo lớp:
> $$P(x \mid C_k) = \prod_{i=1}^{784} P(x_i \mid C_k)$$
> Chuyển sang không gian Log-Likelihood để tránh tràn dưới số học (underflow):
> $$\hat{y} = \arg\max_{k \in \{0, \dots, 9\}} \left( \log P(C_k) + x^\top \log \theta_k \right)$$

> [!note] Ước lượng Tham số & Làm mịn Laplace
> Ước lượng tiên nghiệm $P(C_k)$ và tham số phân phối điểm ảnh $\theta_k$ kèm hệ số làm mịn $\alpha = 0.01$ (tránh xác suất bằng 0):
> $$P(C_k) = \frac{N_k}{N}, \quad \theta_{ik} = \frac{\mu_{ik} + \alpha}{\sum_{j=1}^{784} (\mu_{jk} + \alpha)}$$
> Trong đó $\mu_{ik} = \sum_{n \in C_k} x_{n, i}$ là tổng cường độ sáng pixel $i$ của lớp $C_k$.

> [!warning] Điều kiện dữ liệu
> Mô hình Multinomial coi $x_i$ như "số đếm" nên đầu vào phải **không âm** (ảnh chuẩn hóa về $[0, 1]$). Nếu chuẩn hóa kiểu trừ trung bình, $\theta_{ik}$ có thể âm và $\log$ không xác định.

### 1.2. Luồng thực thi

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 10, "wrappingWidth": 160, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart TB
    subgraph FIT ["① fit(X, y)"]
        direction TB
        F0(["X (N,784), y (N)"]) --> F1{"Còn lớp c?"}
        F1 -->|Có| F2["X_c = X[y==c]"]
        F2 --> F3["prior = |X_c|/N<br/>μ_c = ΣX_c"]
        F3 --> F1
        F1 -->|Hết| F4[("Lưu priors, μ")]
    end

    subgraph PRED ["② predict(X_test)"]
        direction TB
        P0(["X_test (M,784)<br/>+ priors, μ từ ①"]) --> P1{"Còn lớp c?"}
        P1 -->|Có| P2["θ_c = (μ_c+α)<br/>/ Σ(μ_c+α)"]
        P2 --> P3["S_c = log prior<br/>+ X @ log θ_c"]
        P3 --> P1
        P1 -->|Hết| P4["S: (M,10)"]
        P4 --> P5(["ŷ = argmax(S)"])
    end

    classDef io fill:#bbf7d0,stroke:#16a34a,color:#111,stroke-width:1.5px;
    classDef dec fill:#fde68a,stroke:#d97706,color:#111,stroke-width:1.5px;
    classDef box fill:#e9e5ff,stroke:#7c3aed,color:#111,stroke-width:1.5px;
    classDef store fill:#bae6fd,stroke:#0284c7,color:#111,stroke-width:1.5px;
    class F0,P0,P5 io;
    class F1,P1 dec;
    class F2,F3,P2,P3,P4 box;
    class F4 store;
```

### 1.3. Cài đặt

> [!example]- Mã nguồn Python (`naive_bayes.py`)
> 
> ```python
> import numpy as np
> 
> def multinomial_log_pdf(X, mean, var=None, alpha=0.01):
>     """Log-likelihood Multinomial: X @ log(theta), theta được làm mịn Laplace."""
>     theta = (mean + alpha) / (mean + alpha).sum()   # chuẩn hóa để tổng xác suất = 1
>     return X @ np.log(theta)                        # (M,d) @ (d,) -> (M,)
> 
> class NaiveBayes:
>     def __init__(self, log_pdf=multinomial_log_pdf, alpha=0.01):
>         self.log_pdf = log_pdf      # hàm log-likelihood có thể thay thế
>         self.alpha = alpha          # hệ số làm mịn Laplace
>         self.classes_ = None
>         self.priors_ = {}           # P(C_k)
>         self.means_ = {}            # mu_k: tổng cường độ từng pixel của lớp k
> 
>     def fit(self, X, y):
>         """Thống kê tiên nghiệm P(C_k) và tổng pixel mu_k theo từng lớp."""
>         self.classes_ = np.unique(y)
>         n_samples = len(X)
>         for c in self.classes_:
>             X_c = X[y == c]                               # lọc mẫu thuộc lớp c
>             self.priors_[c] = len(X_c) / n_samples        # N_k / N
>             self.means_[c] = X_c.sum(axis=0)              # mu_k, shape (d,)
>         return self
> 
>     def predict(self, X):
>         """Quy tắc MAP: argmax_k [ log P(C_k) + X @ log theta_k ]."""
>         log_posteriors = np.array([
>             np.log(self.priors_[c]) + self.log_pdf(X, self.means_[c], None, alpha=self.alpha)
>             for c in self.classes_
>         ]).T                                              # (K,M) -> (M,K)
>         return self.classes_[np.argmax(log_posteriors, axis=1)]
> ```

---

## 2. Softmax Regression

### 2.1. Cơ sở lý thuyết

> [!info] Mô hình tuyến tính Softmax
> Điểm (logit) và xác suất của từng lớp:
> $$z = W^\top x + b, \qquad P(C_k \mid x) = \frac{e^{z_k}}{\sum_{j=0}^{9} e^{z_j}}$$
> Để ổn định số học, trừ $\max_j z_j$ khỏi mọi logit trước khi lấy mũ (kết quả softmax không đổi, nhưng tránh tràn số).

> [!note] Hàm mất mát & Gradient Descent
> Với ma trận one-hot $Y$ và xác suất dự đoán $P$ trên mini-batch kích thước $B$, mất mát cross-entropy kèm điều chuẩn L2:
> $$\mathcal{L} = -\frac{1}{B} \sum_{n} \log P_{n, y_n} + \frac{\lambda}{2} \lVert W \rVert_F^2$$
> Gradient và quy tắc cập nhật:
> $$\nabla_W \mathcal{L} = \frac{1}{B} X^\top (P - Y) + \lambda W, \qquad \nabla_b \mathcal{L} = \frac{1}{B} \sum_{n} (P_n - Y_n)$$
> $$W \leftarrow W - \eta \, \nabla_W \mathcal{L}, \qquad b \leftarrow b - \eta \, \nabla_b \mathcal{L}$$
> Dự đoán: $\hat{y} = \arg\max_k z_k$ (không cần tính softmax vì hàm mũ đơn điệu tăng).

### 2.2. Luồng thực thi

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 10, "wrappingWidth": 160, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart TB
    subgraph FIT ["① fit(X, y)"]
        direction TB
        F0(["X (N,784), y (N)<br/>W = 0, b = 0"]) --> F1{"Còn epoch?"}
        F1 -->|Có| F2["Xáo trộn chỉ số"]
        F2 --> F3{"Còn batch?"}
        F3 -->|Có| F4["z = XW + b<br/>P = softmax(z)"]
        F4 --> F5["∇W = Xᵀ(P−Y)/B + λW<br/>∇b = Σ(P−Y)/B"]
        F5 --> F6["W −= η∇W<br/>b −= η∇b"]
        F6 --> F3
        F3 -->|Hết| F7["Ghi loss của epoch"]
        F7 --> F1
        F1 -->|Hết| F8[("Lưu W, b")]
    end

    subgraph PRED ["② predict(X_test)"]
        direction TB
        P0(["X_test (M,784)<br/>+ W, b từ ①"]) --> P1["z = XW + b"]
        P1 --> P2(["ŷ = argmax(z)"])
    end

    classDef io fill:#bbf7d0,stroke:#16a34a,color:#111,stroke-width:1.5px;
    classDef dec fill:#fde68a,stroke:#d97706,color:#111,stroke-width:1.5px;
    classDef box fill:#e9e5ff,stroke:#7c3aed,color:#111,stroke-width:1.5px;
    classDef store fill:#bae6fd,stroke:#0284c7,color:#111,stroke-width:1.5px;
    class F0,P0,P2 io;
    class F1,F3 dec;
    class F2,F4,F5,F6,F7,P1 box;
    class F8 store;
```

### 2.3. Cài đặt

> [!example]- Mã nguồn Python (`softmax_regression.py`)
> 
> ```python
> import numpy as np
> 
> class SoftmaxRegression:
>     def __init__(self, lr=0.1, max_epochs=20, batch_size=128, lam=1e-3, seed=42):
>         self.lr = lr                    # learning rate eta
>         self.max_epochs = max_epochs
>         self.batch_size = batch_size
>         self.lam = lam                  # hệ số điều chuẩn L2 (weight decay)
>         self.seed = seed
> 
>     def _softmax(self, z):
>         """Softmax ổn định: trừ max từng hàng trước khi lấy exp."""
>         z_shifted = z - np.max(z, axis=1, keepdims=True)
>         exp_z = np.exp(z_shifted)
>         return exp_z / np.sum(exp_z, axis=1, keepdims=True)
> 
>     def fit(self, X, y):
>         rng = np.random.default_rng(self.seed)
>         N, d = X.shape
>         self.classes_ = np.unique(y)
>         K = len(self.classes_)
> 
>         # Khởi tạo W (d,K), b (K,) bằng 0 (hàm mất mát lồi nên không cần khởi tạo ngẫu nhiên)
>         self.W = np.zeros((d, K), dtype=np.float32)
>         self.b = np.zeros(K, dtype=np.float32)
> 
>         # Mã hóa nhãn one-hot: Y[n, y_n] = 1
>         Y_onehot = np.zeros((N, K), dtype=np.float32)
>         Y_onehot[np.arange(N), y] = 1.0
> 
>         self.loss_history = []
>         for epoch in range(self.max_epochs):
>             indices = rng.permutation(N)                        # xáo trộn dữ liệu mỗi epoch
>             for s in range(0, N, self.batch_size):
>                 batch_idx = indices[s:s + self.batch_size]
>                 X_b, Y_b = X[batch_idx], Y_onehot[batch_idx]
>                 B = len(X_b)
> 
>                 # 1. Forward: logit -> xác suất
>                 probs = self._softmax(X_b @ self.W + self.b)
> 
>                 # 2. Gradient: (P - Y)/B rồi nhân X^T, cộng thêm lam*W của L2
>                 diff = (probs - Y_b) / B
>                 grad_W = X_b.T @ diff + self.lam * self.W
>                 grad_b = diff.sum(axis=0)                       # bias không điều chuẩn
> 
>                 # 3. Cập nhật tham số theo hướng ngược gradient
>                 self.W -= self.lr * grad_W
>                 self.b -= self.lr * grad_b
> 
>             # Ghi cross-entropy trên toàn tập (chưa gồm phần phạt L2) để vẽ đường hội tụ
>             probs_all = self._softmax(X @ self.W + self.b)
>             self.loss_history.append(-np.mean(np.log(probs_all[np.arange(N), y] + 1e-12)))
>         return self
> 
>     def predict(self, X):
>         logits = X @ self.W + self.b
>         return self.classes_[np.argmax(logits, axis=1)]         # argmax logit = argmax xác suất
> ```

---

## 3. Mạng Neuron nhiều lớp (MLP)

### 3.1. Cơ sở lý thuyết

> [!info] Kiến trúc & Lan truyền xuôi
> Kiến trúc $784 \to 128 \to 64 \to 10$, kích hoạt ReLU ở các tầng ẩn, tầng ra là logit. Với $a^{(0)} = X$:
> $$z^{(l)} = a^{(l-1)} W^{(l)\top} + b^{(l)}, \qquad a^{(l)} = \mathrm{ReLU}(z^{(l)}) = \max(0, z^{(l)})$$
> Khởi tạo He (Kaiming): $W^{(l)}_{ij} \sim \mathcal{N}\left(0, \tfrac{2}{n_{l-1}}\right)$, $b^{(l)} = 0$, giúp phương sai tín hiệu ổn định qua các tầng ReLU.

> [!note] Lan truyền ngược (Backpropagation)
> Mất mát cross-entropy theo softmax; delta tại tầng ra (batch kích thước $B$):
> $$\delta^{(L)} = \frac{P - Y}{B}$$
> Qua mỗi tầng, với $\delta^{(l)} = \partial \mathcal{L} / \partial z^{(l)}$:
> $$\nabla W^{(l)} = \delta^{(l)\top} a^{(l-1)}, \qquad \nabla b^{(l)} = \sum_{n} \delta^{(l)}_n, \qquad \delta^{(l-1)} = \left( \delta^{(l)} W^{(l)} \right) \odot \mathbb{1}\left[ z^{(l-1)} > 0 \right]$$

> [!note] Tối ưu SGD có Momentum
> $$v \leftarrow \mu v - \eta \nabla\theta, \qquad \theta \leftarrow \theta + v, \qquad \mu = 0.9$$

> [!info] Vai trò của PyTorch
> Autograd bị tắt (`torch.set_grad_enabled(False)`), mọi gradient đều do hàm tự viết tính và gán thủ công vào `.grad`. PyTorch chỉ cung cấp tensor và `nn.Linear` làm khung.

### 3.2. Luồng thực thi

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 10, "wrappingWidth": 160, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart TB
    subgraph FIT ["① fit(X, y)"]
        direction TB
        F0(["X (N,784), y (N)<br/>Khởi tạo He"]) --> F1{"Còn epoch?"}
        F1 -->|Có| F2["perm = randperm(N)"]
        F2 --> F3{"Còn batch?"}
        F3 -->|Có| F4["Forward<br/>logits, cache"]
        F4 --> F5["loss, δ = (P−Y)/B"]
        F5 --> F6["backward(cache, δ)<br/>gán .grad"]
        F6 --> F7["SGDMomentum.step()"]
        F7 --> F3
        F3 -->|Hết| F1
        F1 -->|Hết| F8(["return self"])
    end

    subgraph BWD ["② backward(cache, δ)"]
        direction TB
        B0(["grad = δ"]) --> B1{"Còn tầng?<br/>(duyệt ngược)"}
        B1 -->|Có| B2{"Tầng là<br/>Linear?"}
        B2 -->|Linear| B3["dW = δᵀ a_in<br/>db = Σδ<br/>grad = δ W"]
        B2 -->|ReLU| B4["grad = grad ⊙<br/>(a_in > 0)"]
        B3 --> B1
        B4 --> B1
        B1 -->|Hết| B5(["Mọi .grad<br/>đã được gán"])
    end

    classDef io fill:#bbf7d0,stroke:#16a34a,color:#111,stroke-width:1.5px;
    classDef dec fill:#fde68a,stroke:#d97706,color:#111,stroke-width:1.5px;
    classDef box fill:#e9e5ff,stroke:#7c3aed,color:#111,stroke-width:1.5px;
    class F0,F8,B0,B5 io;
    class F1,F3,B1,B2 dec;
    class F2,F4,F5,F6,F7,B3,B4 box;
```

> [!note] Dự đoán
> `predict(X)` chạy một lượt lan truyền xuôi rồi lấy $\hat{y} = \arg\max_k z^{(L)}_k$.

### 3.3. Cài đặt

> [!example]- Mã nguồn Python: hàm mất mát và backward từng tầng (`mlp.py`)
> 
> ```python
> import torch
> import torch.nn as nn
> import numpy as np
> 
> torch.set_grad_enabled(False)   # tắt autograd: gradient hoàn toàn do ta tự tính
> 
> def softmax_cross_entropy(logits, y):
>     """Trả về loss và delta tầng ra: (P - Y) / N."""
>     N = logits.shape[0]
>     z = logits - logits.max(dim=1, keepdim=True).values            # ổn định số học
>     log_probs = z - torch.log(torch.exp(z).sum(dim=1, keepdim=True))
>     loss = -log_probs[torch.arange(N), y].mean()
> 
>     Y = torch.zeros_like(logits)
>     Y[torch.arange(N), y] = 1.0                                    # one-hot
>     delta = (torch.exp(log_probs) - Y) / N                         # P - Y, chia cho batch
>     return loss, delta
> 
> def linear_backward(layer, a_in, delta):
>     """Backward qua nn.Linear: dW = delta^T a_in, db = sum(delta), grad_in = delta W."""
>     dW = delta.T @ a_in
>     db = delta.sum(dim=0)
>     grad_in = delta @ layer.weight
>     return dW, db, grad_in
> 
> def relu_backward(a_in, grad):
>     """Đạo hàm ReLU: chỉ cho gradient đi qua nơi đầu vào > 0."""
>     return grad * (a_in > 0).float()
> ```

> [!example]- Mã nguồn Python: forward, backward tổng và bộ tối ưu
> 
> ```python
> def forward_with_cache(model, X):
>     """Forward và lưu (tầng, đầu vào, đầu ra) từng tầng để dùng lại khi backward."""
>     cache, a = [], X
>     for layer in model:
>         a_in = a
>         a = layer(a_in)
>         cache.append((layer, a_in, a))
>     return a, cache
> 
> def backward(cache, grad_out, weight_decay=0.0):
>     """Duyệt ngược cache; gán thủ công .grad cho trọng số từng nn.Linear."""
>     grad = grad_out
>     for layer, a_in, a_out in reversed(cache):
>         if isinstance(layer, nn.Linear):                           # nhánh tầng tuyến tính
>             dW, db, grad = linear_backward(layer, a_in, grad)
>             layer.weight.grad = dW + weight_decay * layer.weight
>             layer.bias.grad = db
>         elif isinstance(layer, nn.ReLU):                           # nhánh hàm kích hoạt
>             grad = relu_backward(a_in, grad)
>     return grad
> 
> class SGDMomentum:
>     """SGD có momentum, cập nhật in-place: v = mu*v - lr*grad; p += v."""
>     def __init__(self, params, lr, momentum=0.9):
>         self.params = list(params)
>         self.lr, self.momentum = lr, momentum
>         self.velocity = [torch.zeros_like(p) for p in self.params]
> 
>     def step(self):
>         for p, v in zip(self.params, self.velocity):
>             v.mul_(self.momentum).sub_(self.lr * p.grad)
>             p.add_(v)
> ```

> [!example]- Mã nguồn Python: lớp `MLPFromScratch`
> 
> ```python
> class MLPFromScratch:
>     def __init__(self, hidden_sizes=[128, 64], lr=0.05, momentum=0.9, max_epochs=15, batch_size=128):
>         self.sizes = [784] + hidden_sizes + [10]
>         self.lr, self.momentum = lr, momentum
>         self.max_epochs, self.batch_size = max_epochs, batch_size
> 
>         # Dựng nn.Sequential: Linear -> ReLU -> ... -> Linear (tầng cuối không ReLU)
>         layers = []
>         for i in range(len(self.sizes) - 1):
>             lin = nn.Linear(self.sizes[i], self.sizes[i + 1])
>             nn.init.kaiming_normal_(lin.weight, nonlinearity="relu")   # khởi tạo He
>             nn.init.zeros_(lin.bias)
>             layers.append(lin)
>             if i < len(self.sizes) - 2:
>                 layers.append(nn.ReLU())
>         self.model = nn.Sequential(*layers)
> 
>     def fit(self, X, y):
>         if isinstance(X, np.ndarray):                              # numpy -> tensor
>             X, y = torch.from_numpy(X).float(), torch.from_numpy(y).long()
> 
>         N = len(X)
>         optimizer = SGDMomentum(self.model.parameters(), lr=self.lr, momentum=self.momentum)
>         for epoch in range(self.max_epochs):
>             perm = torch.randperm(N)                               # xáo trộn mỗi epoch
>             for s in range(0, N, self.batch_size):
>                 idx = perm[s:s + self.batch_size]
>                 X_b, y_b = X[idx], y[idx]
> 
>                 logits, cache = forward_with_cache(self.model, X_b)   # 1. forward
>                 loss, delta = softmax_cross_entropy(logits, y_b)      # 2. loss + delta
>                 backward(cache, delta)                                # 3. backward tự tính
>                 optimizer.step()                                      # 4. cập nhật tham số
>         return self
> 
>     def predict(self, X):
>         if isinstance(X, np.ndarray):
>             X = torch.from_numpy(X).float()
>         logits, _ = forward_with_cache(self.model, X)
>         return logits.argmax(dim=1).numpy()
> ```

---

## 4. Random Forest

### 4.1. Cơ sở lý thuyết

> [!info] Bagging & Subsampling đặc trưng
> Rừng gồm $T$ cây quyết định. Cây thứ $t$ được huấn luyện trên một tập **bootstrap** $\mathcal{D}_t$ gồm $N$ mẫu lấy ngẫu nhiên có hoàn lại từ tập huấn luyện (khoảng $1 - 1/e \approx 63.2\%$ mẫu khác nhau xuất hiện trong mỗi tập). Tại mỗi nút, cây chỉ xét ngẫu nhiên $m = \lfloor\sqrt{d}\rfloor = 28$ đặc trưng, làm các cây ít tương quan với nhau.

> [!note] Tiêu chí chia nút & Biểu quyết đa số
> Độ tạp Gini của tập $S$ và ngưỡng chia $(j, s)$ chọn trong $m$ đặc trưng ngẫu nhiên:
> $$G(S) = 1 - \sum_{k} p_k^2, \qquad (j^*, s^*) = \arg\min_{j, s} \left[ \frac{\lvert S_L \rvert}{\lvert S \rvert} G(S_L) + \frac{\lvert S_R \rvert}{\lvert S \rvert} G(S_R) \right]$$
> Dự đoán bằng biểu quyết đa số giữa $T$ cây $h_t$:
> $$\hat{y} = \arg\max_{k} \sum_{t=1}^{T} \mathbb{1}\left[ h_t(x) = k \right]$$

> [!info] Vì sao rừng giảm phương sai
> Nếu mỗi cây có phương sai $\sigma^2$ và hệ số tương quan đôi một $\rho$, phương sai của trung bình $T$ cây là:
> $$\mathrm{Var} = \rho \sigma^2 + \frac{1 - \rho}{T} \sigma^2$$
> Tăng $T$ chỉ triệt tiêu số hạng thứ hai, còn subsampling đặc trưng làm giảm $\rho$.

### 4.2. Luồng thực thi

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 10, "wrappingWidth": 160, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart TB
    subgraph FIT ["① fit(X, y)"]
        direction TB
        F0(["X (N,784), y (N)"]) --> F1{"Còn cây t ≤ T?"}
        F1 -->|Có| F2["idx = rng.choice(N, N,<br/>replace=True)"]
        F2 --> F3["X_boot, y_boot<br/>= X[idx], y[idx]"]
        F3 --> F4["Tree(max_depth,<br/>max_features=√d)<br/>.fit(X_boot, y_boot)"]
        F4 --> F5["trees.append(tree)"]
        F5 --> F1
        F1 -->|Hết| F6[("Lưu T cây")]
    end

    subgraph PRED ["② predict(X_test)"]
        direction TB
        P0(["X_test (M,784)<br/>+ T cây từ ①"]) --> P1["preds = mỗi cây<br/>predict(X)<br/>shape (T, M)"]
        P1 --> P2{"Còn mẫu j?"}
        P2 -->|Có| P3["counts = bincount<br/>(preds[:, j])<br/>ŷ_j = argmax(counts)"]
        P3 --> P2
        P2 -->|Hết| P4(["ŷ (M,)"])
    end

    classDef io fill:#bbf7d0,stroke:#16a34a,color:#111,stroke-width:1.5px;
    classDef dec fill:#fde68a,stroke:#d97706,color:#111,stroke-width:1.5px;
    classDef box fill:#e9e5ff,stroke:#7c3aed,color:#111,stroke-width:1.5px;
    classDef store fill:#bae6fd,stroke:#0284c7,color:#111,stroke-width:1.5px;
    class F0,P0,P4 io;
    class F1,P2 dec;
    class F2,F3,F4,F5,P1,P3 box;
    class F6 store;
```

> [!question] Một cây quyết định xử lý mỗi nút như thế nào?
> Sơ đồ rẽ nhánh khi dựng một nút (điều kiện dừng và chia):

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 10, "wrappingWidth": 160, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart TB
    N0(["Nút với tập mẫu S"]) --> N1{"depth = max_depth<br/>hoặc S thuần nhất?"}
    N1 -->|Có| N2(["Lá: nhãn đa số của S"])
    N1 -->|Không| N3["Chọn ngẫu nhiên<br/>m = √d đặc trưng"]
    N3 --> N4["Tìm (j, s) giảm<br/>Gini nhiều nhất"]
    N4 --> N5["Chia S thành<br/>S_trái, S_phải"]
    N5 --> N6["Đệ quy cho 2 nút con<br/>(depth + 1)"]

    classDef io fill:#bbf7d0,stroke:#16a34a,color:#111,stroke-width:1.5px;
    classDef dec fill:#fde68a,stroke:#d97706,color:#111,stroke-width:1.5px;
    classDef box fill:#e9e5ff,stroke:#7c3aed,color:#111,stroke-width:1.5px;
    class N0,N2 io;
    class N1 dec;
    class N3,N4,N5,N6 box;
```

### 4.3. Cài đặt

> [!example]- Mã nguồn Python (`ensemble.py`)
> 
> ```python
> import numpy as np
> from sklearn.tree import DecisionTreeClassifier
> 
> class RandomForestFromScratch:
>     def __init__(self, n_estimators=50, max_depth=15, max_features="sqrt", seed=42):
>         self.n_estimators = n_estimators    # số cây T
>         self.max_depth = max_depth          # độ sâu tối đa mỗi cây
>         self.max_features = max_features    # số đặc trưng xét mỗi nút: sqrt(d)
>         self.seed = seed
>         self.trees = []
> 
>     def fit(self, X, y):
>         rng = np.random.default_rng(self.seed)
>         N = len(X)
>         self.trees = []
>         for i in range(self.n_estimators):
>             # 1. Bootstrap: lấy N mẫu có hoàn lại
>             boot_idx = rng.choice(N, size=N, replace=True)
>             X_boot, y_boot = X[boot_idx], y[boot_idx]
> 
>             # 2. Huấn luyện một cây cơ sở, mỗi nút chỉ xét sqrt(d) đặc trưng ngẫu nhiên
>             tree = DecisionTreeClassifier(
>                 max_depth=self.max_depth,
>                 max_features=self.max_features,
>                 random_state=self.seed + i,   # mỗi cây một seed để các cây khác nhau
>             )
>             tree.fit(X_boot, y_boot)
>             self.trees.append(tree)
>         return self
> 
>     def predict(self, X):
>         # 3. Biểu quyết đa số: ma trận nhãn dự đoán (T cây, M mẫu)
>         predictions = np.array([tree.predict(X) for tree in self.trees])
> 
>         final_preds = []
>         for j in range(X.shape[0]):
>             counts = np.bincount(predictions[:, j])   # đếm phiếu của từng nhãn cho mẫu j
>             final_preds.append(np.argmax(counts))     # nhãn nhiều phiếu nhất thắng
>         return np.array(final_preds)
> ```

---

## 5. Tổng hợp nhanh

> [!abstract] So sánh cấu trúc 4 phương pháp
> Bảng dưới tóm tắt bản chất từng mô hình. Số liệu thực nghiệm (accuracy, thời gian) bổ sung ở mục kết quả.

|Phương pháp|Loại mô hình|Cách huấn luyện|Dự đoán|
|---|---|---|---|
|Naïve Bayes|Sinh (generative), xác suất|Đếm thống kê, 1 lượt qua dữ liệu|$\arg\max_k$ của log-posterior, $O(MdK)$|
|Softmax Regression|Phân biệt (discriminative), tuyến tính|Mini-batch Gradient Descent|$\arg\max_k z_k$, $O(MdK)$|
|MLP|Phân biệt, phi tuyến|Backpropagation + SGD Momentum|Một lượt forward, $O(M \cdot \#\text{tham số})$|
|Random Forest|Ensemble của cây|$T$ cây độc lập trên bootstrap|Duyệt $T$ cây rồi biểu quyết, $O(M \cdot T \cdot \text{depth})$|