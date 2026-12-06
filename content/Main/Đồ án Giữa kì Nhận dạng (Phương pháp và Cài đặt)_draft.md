
# Phương pháp và Cài đặt

> [!abstract] Tổng quan
> Báo cáo cài đặt 4 bộ phân lớp cho MNIST ($d = 784$ đặc trưng, $K = 10$ lớp): **Multinomial Naïve Bayes**, **Softmax Regression**, **MLP** (lan truyền ngược tự viết, PyTorch chỉ làm khung) và **Random Forest** (Bagging). Mỗi phương pháp gồm: công thức → thuật toán → sơ đồ luồng.

|Phương pháp|Tham số được học|Siêu tham số mặc định|Chi phí dự đoán|
|---|---|---|---|
|Naïve Bayes|$P(C_k)$, $\mu_k$|$\alpha = 0.01$|$O(MdK)$|
|Softmax Regression|$W \in \mathbb{R}^{d \times K}$, $b$|$\eta = 0.1$, 20 epoch, batch 128, $\lambda = 10^{-3}$|$O(MdK)$|
|MLP|$W^{(l)}$, $b^{(l)}$|[128, 64], $\eta = 0.05$, $\mu = 0.9$, 15 epoch, batch 128|$O(M \cdot \#\text{tham số})$|
|Random Forest|$T$ cây quyết định|$T = 50$, `max_depth` = 15, $m = \sqrt{d}$|$O(M \cdot T \cdot \text{depth})$|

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

### 1.2. Thuật toán

> [!example] Thuật toán 1: Multinomial Naïve Bayes
> **Huấn luyện** `fit(X, y)`
> 1. Với mỗi lớp $c$: lọc $X_c \leftarrow \{x_n : y_n = c\}$.
> 2. Tính $P(C_c) \leftarrow \lvert X_c \rvert / N$ và $\mu_c \leftarrow \sum_{x \in X_c} x$.
> 
> **Dự đoán** `predict(X)`
> 3. Với mỗi lớp $c$: tính các giá trị sau:
>    $$\theta_c \leftarrow \frac{\mu_c + \alpha}{\sum (\mu_c + \alpha)}$$
>    $$S_c \leftarrow \log P(C_c) + X \log \theta_c$$
> 4. Xếp $S_c$ thành ma trận $S \in \mathbb{R}^{M \times K}$, trả về $\hat{y} \leftarrow \arg\max_c S$ theo từng hàng.

### 1.3. Luồng thực thi

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 16, "wrappingWidth": 170, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}, "themeCSS": "foreignObject, foreignObject div, .label, .label div, .node text { overflow: visible !important; }"}}%%
flowchart TB
    subgraph FIT ["① fit(X, y)"]
        direction TB
        F0("X (N,784)<br/>y (N)") --> F1{"Còn lớp c?"}
        F1 -->|Có| F2["X_c = X[y==c]"]
        F2 --> F3["prior = |X_c|/N<br/>μ_c = ΣX_c"]
        F3 --> F1
        F1 -->|Hết| F4[("Lưu<br/>priors, μ")]
    end

    subgraph PRED ["② predict(X_test)"]
        direction TB
        P0("X_test (M,784)<br/>+ priors, μ từ ①") --> P1{"Còn lớp c?"}
        P1 -->|Có| P2["θ_c = (μ_c+α)<br/>/ Σ(μ_c+α)"]
        P2 --> P3["S_c = log prior<br/>+ X @ log θ_c"]
        P3 --> P1
        P1 -->|Hết| P4["S: (M,10)"]
        P4 --> P5("pred =<br/>argmax(S)")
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
> $$W \leftarrow W - \eta \nabla_W \mathcal{L}, \qquad b \leftarrow b - \eta \nabla_b \mathcal{L}$$
> Dự đoán: $\hat{y} = \arg\max_k z_k$ (không cần tính softmax vì hàm mũ đơn điệu tăng).

### 2.2. Thuật toán

> [!example] Thuật toán 2: Softmax Regression (Mini-batch GD)
> **Huấn luyện** `fit(X, y)`
> 1. Khởi tạo $W \leftarrow 0$, $b \leftarrow 0$; mã hóa nhãn one-hot $Y$.
> 2. Lặp qua từng epoch: xáo trộn chỉ số mẫu, chia thành các mini-batch $(X_B, Y_B)$.
> 3. Với mỗi mini-batch:
>    - $P \leftarrow \mathrm{softmax}(X_B W + b)$
>    - $\nabla_W \leftarrow X_B^\top (P - Y_B)/B + \lambda W$, $\; \nabla_b \leftarrow \sum (P - Y_B)/B$
>    - $W \leftarrow W - \eta \nabla_W$, $\; b \leftarrow b - \eta \nabla_b$
> 4. Cuối epoch: ghi lại cross-entropy trên toàn tập để vẽ đường hội tụ.
> 
> **Dự đoán** `predict(X)`
> 5. Lấy kết quả bằng $\hat{y} \leftarrow \arg\max_k (XW + b)_k$.

### 2.3. Luồng thực thi

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 16, "wrappingWidth": 170, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}, "themeCSS": "foreignObject, foreignObject div, .label, .label div, .node text { overflow: visible !important; }"}}%%
flowchart TB
    subgraph FIT ["① fit(X, y)"]
        direction TB
        F0("X (N,784), y (N)<br/>W = 0, b = 0") --> F1{"Còn epoch?"}
        F1 -->|Có| F2["Xáo trộn chỉ số"]
        F2 --> F3{"Còn batch?"}
        F3 -->|Có| F4["z = XW + b<br/>P = softmax(z)"]
        F4 --> F5["∇W = Xᵀ(P−Y)/B + λW<br/>∇b = Σ(P−Y)/B"]
        F5 --> F6["W −= η∇W<br/>b −= η∇b"]
        F6 --> F3
        F3 -->|Hết| F7["Ghi loss epoch"]
        F7 --> F1
        F1 -->|Hết| F8[("Lưu W, b")]
    end

    subgraph PRED ["② predict(X_test)"]
        direction TB
        P0("X_test (M,784)<br/>+ W, b từ ①") --> P1["Tính logit<br/>z = X W + b"]
        P1 --> P2("pred =<br/>argmax(z)")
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

---

## 3. Mạng Neuron nhiều lớp (MLP)

### 3.1. Cơ sở lý thuyết

> [!info] Kiến trúc & Lan truyền xuôi
> Kiến trúc $784 \to 128 \to 64 \to 10$, kích hoạt ReLU ở các tầng ẩn, tầng ra là logit. Với $a^{(0)} = X$:
> $$z^{(l)} = a^{(l-1)} W^{(l)\top} + b^{(l)}, \qquad a^{(l)} = \mathrm{ReLU}(z^{(l)}) = \max(0, z^{(l)})$$
> Khởi tạo He (Kaiming): $W^{(l)}_{ij} \sim \mathcal{N}\left(0, \frac{2}{n_{l-1}}\right)$, $b^{(l)} = 0$. Dự đoán: $\hat{y} = \arg\max_k z^{(L)}_k$ sau một lượt lan truyền xuôi.

> [!note] Lan truyền ngược & Tối ưu Momentum
> Mất mát cross-entropy theo softmax; delta tại tầng ra (batch kích thước $B$):
> $$\delta^{(L)} = \frac{P - Y}{B}$$
> Qua mỗi tầng, với $\delta^{(l)} = \partial \mathcal{L} / \partial z^{(l)}$:
> $$\nabla W^{(l)} = \delta^{(l)\top} a^{(l-1)}, \qquad \nabla b^{(l)} = \sum_{n} \delta^{(l)}_n, \qquad \delta^{(l-1)} = \left( \delta^{(l)} W^{(l)} \right) \odot \mathbb{1}\left[ z^{(l-1)} > 0 \right]$$
> SGD có Momentum:
> $$v \leftarrow \mu v - \eta \nabla\theta, \qquad \theta \leftarrow \theta + v$$
> (với $\mu = 0.9$). Autograd của PyTorch bị tắt, mọi gradient đều tự tính và gán thủ công vào `.grad`; PyTorch chỉ làm khung (tensor, `nn.Linear`).

### 3.2. Thuật toán

> [!example] Thuật toán 3: MLP với Backpropagation tự viết
> **Huấn luyện** `fit(X, y)`
> Khởi tạo He; với mỗi epoch, xáo trộn dữ liệu và duyệt từng mini-batch:
> 1. **Forward:** tính $z^{(l)}, a^{(l)}$ từng tầng, lưu cache $(\text{tầng}, a_{in})$.
> 2. **Loss:** tính xác suất và đạo hàm tầng ra:
>    $$P \leftarrow \mathrm{softmax}(z^{(L)}), \quad \delta \leftarrow \frac{P - Y}{B}$$
> 3. **Backward:** duyệt ngược cache:
>    - **Nếu** tầng là Linear: $\nabla W \leftarrow \delta^\top a_{in}$, $\nabla b \leftarrow \sum \delta$, $\delta \leftarrow \delta W$.
>    - **Nếu** tầng là ReLU: $\delta \leftarrow \delta \odot \mathbb{1}[a_{in} > 0]$.
> 4. **Cập nhật:** $v \leftarrow \mu v - \eta \nabla\theta$, $\; \theta \leftarrow \theta + v$.
> 
> **Dự đoán** `predict(X)`
> 5. Forward một lượt, $\hat{y} \leftarrow \arg\max_k z^{(L)}_k$.

### 3.3. Luồng thực thi

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 16, "wrappingWidth": 170, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}, "themeCSS": "foreignObject, foreignObject div, .label, .label div, .node text { overflow: visible !important; }"}}%%
flowchart TB
    subgraph FIT ["① fit(X, y)"]
        direction TB
        F0("X (N,784), y (N)<br/>Khởi tạo He") --> F1{"Còn epoch?"}
        F1 -->|Có| F2["perm = randperm(N)"]
        F2 --> F3{"Còn batch?"}
        F3 -->|Có| F4["Forward<br/>logits, cache"]
        F4 --> F5["loss, δ = (P−Y)/B"]
        F5 --> F6["backward(cache, δ)<br/>gán .grad"]
        F6 --> F7["SGDMomentum.step()"]
        F7 --> F3
        F3 -->|Hết| F1
        F1 -->|Hết| F8("return self")
    end

    subgraph BWD ["② backward(cache, δ)"]
        direction TB
        B0("grad = δ") --> B1{"Còn tầng?<br/>(duyệt ngược)"}
        B1 -->|Có| B2{"Tầng là<br/>Linear?"}
        B2 -->|Linear| B3["dW = δᵀ a_in<br/>db = Σδ<br/>grad = δ W"]
        B2 -->|ReLU| B4["grad = grad ⊙<br/>(a_in > 0)"]
        B3 --> B1
        B4 --> B1
        B1 -->|Hết| B5("Mọi .grad<br/>đã được gán")
    end

    classDef io fill:#bbf7d0,stroke:#16a34a,color:#111,stroke-width:1.5px;
    classDef dec fill:#fde68a,stroke:#d97706,color:#111,stroke-width:1.5px;
    classDef box fill:#e9e5ff,stroke:#7c3aed,color:#111,stroke-width:1.5px;
    class F0,F8,B0,B5 io;
    class F1,F3,B1,B2 dec;
    class F2,F4,F5,F6,F7,B3,B4 box;
```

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

### 4.2. Thuật toán

> [!example] Thuật toán 4: Random Forest
> **Huấn luyện** `fit(X, y)`
> Lặp với $t = 1, \dots, T$:
> 1. Lấy mẫu bootstrap $\mathcal{D}_t$: chọn $N$ chỉ số có hoàn lại.
> 2. Dựng cây $h_t$ trên $\mathcal{D}_t$ (độ sâu $\le$ `max_depth`): tại mỗi nút, chọn ngẫu nhiên $m$ đặc trưng và chia theo $(j^*, s^*)$ giảm Gini nhiều nhất; dừng khi đạt độ sâu tối đa hoặc nút thuần nhất.
> 3. Thêm $h_t$ vào rừng.
> 
> **Dự đoán** `predict(X)`
> 4. Mỗi cây dự đoán nhãn, tạo ma trận $(T, M)$.
> 5. Với mỗi mẫu: đếm phiếu từng nhãn, trả về nhãn có nhiều phiếu nhất.

### 4.3. Luồng thực thi

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 16, "wrappingWidth": 170, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}, "themeCSS": "foreignObject, foreignObject div, .label, .label div, .node text { overflow: visible !important; }"}}%%
flowchart TB
    subgraph FIT ["① fit(X, y)"]
        direction TB
        F0("X (N,784)<br/>y (N)") --> F1{"Còn cây t ≤ T?"}
        F1 -->|Có| F2["idx = rng.choice<br/>(N, N, replace=True)"]
        F2 --> F3["X_boot, y_boot<br/>= X[idx], y[idx]"]
        F3 --> F4["Tree(max_depth,<br/>max_features=√d)<br/>.fit(X_boot, y_boot)"]
        F4 --> F5["trees.append(tree)"]
        F5 --> F1
        F1 -->|Hết| F6[("Lưu T cây")]
    end

    subgraph PRED ["② predict(X_test)"]
        direction TB
        P0("X_test (M,784)<br/>+ T cây từ ①") --> P1["preds = mỗi cây<br/>predict(X)<br/>shape (T, M)"]
        P1 --> P2{"Còn mẫu j?"}
        P2 -->|Có| P3["counts = bincount<br/>(preds[:, j])<br/>pred_j = argmax(counts)"]
        P3 --> P2
        P2 -->|Hết| P4("pred (M,)")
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
%%{init: {"flowchart": {"nodeSpacing": 25, "rankSpacing": 30, "padding": 16, "wrappingWidth": 170, "useMaxWidth": true}, "themeVariables": {"fontFamily": "Segoe UI, Arial, sans-serif"}, "themeCSS": "foreignObject, foreignObject div, .label, .label div, .node text { overflow: visible !important; }"}}%%
flowchart TB
    N0("Nút với<br/>tập mẫu S") --> N1{"depth = max_depth<br/>hoặc S thuần nhất?"}
    N1 -->|Có| N2("Lá: nhãn<br/>đa số của S")
    N1 -->|Không| N3["Chọn ngẫu nhiên<br/>m = √d đặc trưng"]
    N3 --> N4["Tìm (j, s) giảm<br/>Gini nhiều nhất"]
    N4 --> N5["Chia S thành<br/>S_trái, S_phải"]
    N5 --> N6["Đệ quy hai nút con<br/>(depth + 1)"]

    classDef io fill:#bbf7d0,stroke:#16a34a,color:#111,stroke-width:1.5px;
    classDef dec fill:#fde68a,stroke:#d97706,color:#111,stroke-width:1.5px;
    classDef box fill:#e9e5ff,stroke:#7c3aed,color:#111,stroke-width:1.5px;
    class N0,N2 io;
    class N1 dec;
    class N3,N4,N5,N6 box;
```