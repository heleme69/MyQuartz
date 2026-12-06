
# Multinomial Naive Bayes — Công thức LaTeX

## 1. Tổng quan mô hình

### 1.1. Định lý Bayes và quy tắc MAP

$$P(Y=c\mid X=x)=\frac{P(Y=c)\,P(X=x\mid Y=c)}{P(X=x)}$$

$$\boxed{\hat{y}=\arg\max_c\; P(Y=c)\,P(X=x\mid Y=c)}$$

### 1.2. Giả định Multinomial

Vector đặc trưng:

$$x=(x_1,x_2,\ldots,x_d)$$

Tham số lớp:

$$\boldsymbol{\theta}_c=(\theta_{c1},\ldots,\theta_{cd}),\qquad \theta_{cj}\ge 0,\quad \sum_{j=1}^{d}\theta_{cj}=1$$

Phân phối Multinomial:

$$P(x\mid c)=\frac{\left(\sum_j x_j\right)!}{\prod_j x_j!}\prod_{j=1}^{d}\theta_{cj}^{x_j}$$

Bỏ hệ số tổ hợp (không phụ thuộc lớp khi $x$ cố định):

$$P(x\mid c)\propto\prod_{j=1}^{d}\theta_{cj}^{x_j}$$

Lấy logarithm:

$$\boxed{s_c(x)=\log P(Y=c)+\sum_{j=1}^{d}x_j\log\theta_{cj}}$$

### 1.3. Kích thước dữ liệu

| Đại lượng | Shape | Ý nghĩa |
|---|---|---|
| `X_train` | `(m, 784)` | m ảnh huấn luyện |
| `y_train` | `(m,)` | Nhãn tương ứng |
| `classes_` | `(K,)` | K lớp xuất hiện trong train |
| `X_test` | `(N, 784)` | N ảnh cần dự đoán |
| `log_posteriors` sau chuyển vị | `(N, K)` | Điểm phân lớp |
| `predict(X_test)` | `(N,)` | Nhãn dự đoán |

---

## 2. `multinomial_log_pdf()` — Laplace smoothing

### 2.2. Công thức

Tổng đặc trưng theo lớp:

$$T_{cj}=\sum_{i:\,y_i=c}x_{ij}$$

Ước lượng tham số:

$$\boxed{\theta_{cj}=\frac{T_{cj}+\alpha}{\sum_{r=1}^{d}T_{cr}+d\alpha}}$$

### 2.3. Vì sao cần Laplace smoothing?

Nếu không làm mịn và $T_{cj}=0$:

$$\theta_{cj}=0\;\Longrightarrow\;\log\theta_{cj}=\log 0=-\infty$$

Với $\alpha>0$:

$$T_{cj}+\alpha>0\;\Longrightarrow\;\theta_{cj}>0$$

### 2.4. Ví dụ tính tay

$$T_c=[3,1,0]$$

$$T_c+\alpha=[4,2,1],\qquad 4+2+1=7$$

$$\theta_c=\left[\frac{4}{7},\frac{2}{7},\frac{1}{7}\right]$$

$$\log\theta_c\approx[-0.5596,\;-1.2528,\;-1.9459]$$

Với mẫu $x=[2,1,0]$:

$$
\begin{aligned}
\ell_c(x)
&=2\log\frac{4}{7}+\log\frac{2}{7}+0\cdot\log\frac{1}{7}\\
&\approx 2(-0.5596)-1.2528\\
&\approx -2.3720
\end{aligned}
$$

### 2.5. Cơ chế nhân ma trận

$$
X=
\begin{bmatrix}
2 & 1 & 0\\
0 & 2 & 1
\end{bmatrix},
\qquad
\log\theta=
\begin{bmatrix}
a\\ b\\ c
\end{bmatrix}
$$

$$
X\@\,\log\theta=
\begin{bmatrix}
2a+b\\
2b+c
\end{bmatrix}
$$

Tương đương:

$$(X\cdot\log\theta)\text{ rồi }\texttt{sum(axis=1)}$$

---

## 3. `__init__()` — khởi tạo mô hình

| Thành phần | Loại | Cách xác định |
|---|---|---|
| `alpha` | Siêu tham số | Chọn trước khi huấn luyện |
| `log_pdf` | Thành phần cấu hình | Hàm truyền khi khởi tạo |
| `priors_` | Tham số học | Tính từ tần suất nhãn |
| `means_` | Thống kê học | Tổng đặc trưng theo lớp |

---

## 4. `fit(X, y)` — học prior và tổng đặc trưng

### 4.2. Ước lượng prior

$$\boxed{\hat{\pi}_c=\frac{n_c}{m}}$$

### 4.3. Tổng đặc trưng theo lớp

$$X_c\in\mathbb{R}^{n_c\times d}$$

$$T_c=[T_{c1},T_{c2},\ldots,T_{cd}],\qquad T_{cj}=\sum_{i:\,y_i=c}x_{ij}$$

### 4.4. Ví dụ ma trận đầy đủ

$$
X=
\begin{bmatrix}
2&1&0\\
1&0&1\\
0&2&1\\
0&1&3
\end{bmatrix},
\qquad
y=[2,2,7,7]
$$

$$
X_2=
\begin{bmatrix}
2&1&0\\
1&0&1
\end{bmatrix},
\qquad
P(Y=2)=\frac{2}{4}=0.5
$$

$$T_2=[2+1,\;1+0,\;0+1]=[3,1,1]$$

$$
X_7=
\begin{bmatrix}
0&2&1\\
0&1&3
\end{bmatrix},
\qquad
P(Y=7)=\frac{2}{4}=0.5,
\qquad
T_7=[0,3,4]
$$

Sau `fit()`:

```
classes_ = [2, 7]

priors_ = {
    2: 0.5,
    7: 0.5
}

means_ = {
    2: array([3, 1, 1]),
    7: array([0, 3, 4])
}
```

---

## 5. `predict(X)` — log-score và MAP

### 5.2. Công thức

$$s_c(x)=\log\hat{\pi}_c+\sum_{j=1}^{d}x_j\log\theta_{cj}$$

### 5.3. Ví dụ tính toán

$$
\theta_2=\frac{[4,2,2]}{8}=[0.5,\;0.25,\;0.25]
$$

$$
\theta_7=\frac{[1,4,5]}{10}=[0.1,\;0.4,\;0.5]
$$

$$
X_{\mathrm{test}}=
\begin{bmatrix}
2&1&0\\
0&1&2\\
1&1&1
\end{bmatrix}
$$

**Mẫu 1** — $x=[2,1,0]$:

$$
\begin{aligned}
s_2(x)&=\log 0.5+2\log 0.5+\log 0.25\approx -3.4657\\
s_7(x)&=\log 0.5+2\log 0.1+\log 0.4\approx -6.2146
\end{aligned}
$$

Vì $s_2(x)>s_7(x)$ nên dự đoán nhãn $2$.

**Mẫu 2** — $x=[0,1,2]$:

$$s_2(x)=\log 0.5+\log 0.25+2\log 0.25\approx -4.8520$$

$$s_7(x)=\log 0.5+\log 0.4+2\log 0.5\approx -2.9957$$

Dự đoán nhãn $7$.

**Mẫu 3** — $x=[1,1,1]$:

$$s_2(x)=\log 0.5+\log 0.5+\log 0.25+\log 0.25\approx -4.1589$$

$$s_7(x)=\log 0.5+\log 0.1+\log 0.4+\log 0.5\approx -4.6052$$

Dự đoán nhãn $2$.

Ma trận điểm:

$$
S\approx
\begin{bmatrix}
-3.4657&-6.2146\\
-4.8520&-2.9957\\
-4.1589&-4.6052
\end{bmatrix}
$$

Kết quả cuối:

$$\boxed{\hat{y}=[2,7,2]}$$

### 5.4. Cơ chế ghép mảng và chuyển vị

Trước `.T` — shape $(K,N)$:

$$
\begin{bmatrix}
-3.4657&-4.8520&-4.1589\\
-6.2146&-2.9957&-4.6052
\end{bmatrix}
$$

Sau `.T` — shape $(N,K)$:

$$
\begin{bmatrix}
-3.4657&-6.2146\\
-4.8520&-2.9957\\
-4.1589&-4.6052
\end{bmatrix}
$$

### 5.5. `argmax()` và ánh xạ nhãn

$$\text{indices}=[0,1,0]$$

$$\hat{y}=\texttt{classes\_}[[0,1,0]]=[2,7,2]$$

---

## 6. Bảng kích thước mảng NumPy

| Biểu thức | Shape vào | Shape ra | Ý nghĩa |
|---|---|---|---|
| `np.unique(y)` | `(m,)` | `(K,)` | Nhãn duy nhất |
| `y == c` | `(m,)` | `(m,)` bool | Mặt nạ lớp |
| `X[y == c]` | `(m,d)` | `(n_c,d)` | Lọc hàng thuộc lớp |
| `X_c.sum(axis=0)` | `(n_c,d)` | `(d,)` | Tổng theo đặc trưng |
| `mean + alpha` | `(d,)` + scalar | `(d,)` | Broadcasting |
| `np.log(theta)` | `(d,)` | `(d,)` | Log từng phần tử |
| `X @ np.log(theta)` | `(N,d) @ (d,)` | `(N,)` | Log-likelihood |
| `np.array(log_posteriors)` | K vector `(N,)` | `(K,N)` | Ghép theo lớp |
| `.T` | `(K,N)` | `(N,K)` | Chuyển vị |
| `np.argmax(..., axis=1)` | `(N,K)` | `(N,)` | Chọn lớp tốt nhất |
| `classes_[indices]` | `(K,)`, `(N,)` | `(N,)` | Nhãn gốc |

### 6.1. `axis=0` và `axis=1`

$$
X=
\begin{bmatrix}
2&1&0\\
1&0&1
\end{bmatrix}
$$

$$X.\texttt{sum(axis=0)}=[3,1,1]$$

$$X.\texttt{sum(axis=1)}=[3,2]$$

---

## 7. Đặc điểm toán học

### 7.1. Ước lượng trực tiếp (không gradient descent)

$$\hat{\pi}_c=\frac{n_c}{m},
\qquad
\hat{\theta}_{cj}=\frac{T_{cj}+\alpha}{\sum_r T_{cr}+d\alpha}$$

### 7.2. Ý nghĩa `alpha`

$$\alpha\to\infty\;\Longrightarrow\;\theta_{cj}\to\frac{1}{d}$$

### 7.3. Log-space

$$
\prod_{j=1}^{784}\theta_{cj}^{x_j}
\;\longrightarrow\;
\log\prod_{j=1}^{784}\theta_{cj}^{x_j}
=\sum_{j=1}^{784}x_j\log\theta_{cj}
$$

### 7.4. Posterior và MAP

$$P(c\mid x)\propto P(c)\,P(x\mid c)$$

$$\hat{y}=\arg\max_c s_c(x)$$

---

## 8. Bảng tra cứu toán học ↔ mã nguồn ↔ shape

| Đại lượng | Ký hiệu | Mã nguồn | Shape |
|---|---|---|---|
| Số mẫu train | $m$ | `len(X)` | Scalar |
| Số mẫu dự đoán | $N$ | `len(X)` trong `predict` | Scalar |
| Số đặc trưng | $d$ | `X.shape[1]` | Scalar |
| Số lớp | $K$ | `len(classes_)` | Scalar |
| Nhãn lớp | $c$ | `classes_` | `(K,)` |
| Số mẫu lớp | $n_c$ | `len(X_c)` | Scalar |
| Prior | $\hat{\pi}_c$ | `priors_[c]` | Scalar |
| Tổng đặc trưng | $T_c$ | `means_[c]` | `(d,)` |
| Smoothing | $\alpha$ | `alpha` | Scalar |
| Xác suất đặc trưng | $\theta_c$ | `theta` | `(d,)` |
| Log xác suất | $\log\theta_c$ | `np.log(theta)` | `(d,)` |
| Log-likelihood | $\ell_c(x)$ | `X @ np.log(theta)` | `(N,)` |
| Log-prior | $\log\hat{\pi}_c$ | `prior_term` | Scalar |
| Log-score | $s_c(x)$ | `prior_term + likelihood_term` | `(N,)` |
| Ma trận điểm | $S$ | `log_posteriors` sau `.T` | `(N,K)` |
| Chỉ số lớp | $k^*$ | `np.argmax(..., axis=1)` | `(N,)` |
| Nhãn dự đoán | $\hat{y}$ | `predict(X)` | `(N,)` |

---

## 9. Câu hỏi bảo vệ nhanh

**Q1.** Vì sao gọi là Naive Bayes?  
→ Giả định độc lập có điều kiện giữa các đặc trưng khi biết lớp.

**Q2.** Multinomial NB khác Gaussian NB?  
→ Gaussian mô hình hóa từng đặc trưng bằng phân phối chuẩn $(\mu,\sigma^2)$; Multinomial mô hình hóa tỷ trọng qua $\theta_{cj}$.

**Q3.** Vì sao dùng tổng pixel thay vì trung bình?  
→ MNB ước lượng $\theta_{cj}$ từ tổng trọng số quan sát theo lớp, sau đó chuẩn hóa.

**Q4.** `means_` có phải mean?  
→ Không. Giá trị lưu là $T_c=X_c.\texttt{sum(axis=0)}$.

**Q5.** `alpha` có vai trò gì?  
→ Làm mịn để tránh $\theta_{cj}=0$ và giảm ảnh hưởng đặc trưng hiếm.

**Q6.** Vì sao dùng logarithm?  
→ Biến tích thành tổng, tránh underflow, thuận tiện cho `X @ log(theta)`.

**Q7.** Vì sao không cần posterior chuẩn hóa?  
→ MAP chỉ cần so sánh $s_c(x)$; mẫu số Bayes giống nhau cho mọi lớp.

**Q8.** `X @ np.log(theta)` làm gì?  
→ Tích vô hướng từng mẫu với vector log xác suất đặc trưng của một lớp.

**Q9.** Vì sao cần `.T`?  
→ Chuyển $(K,N)\to(N,K)$ để `argmax(axis=1)` chọn lớp theo từng mẫu.

**Q10.** Vì sao cần `classes_`?  
→ Ánh xạ chỉ số cột `argmax` về nhãn gốc (kể cả nhãn không liên tiếp).

**Q11.** Có Gradient Descent không?  
→ Không. Prior và $\theta$ tính trực tiếp từ thống kê dữ liệu.

**Q12.** Dùng MNB cho pixel MNIST chuẩn hóa được không?  
→ Có thể áp dụng công thức log-score cho giá trị không âm, nhưng pixel phân số không đúng hoàn toàn giả định dữ liệu đếm nguyên.

**Q13.** `predict()` có trả xác suất không?  
→ Không. Chỉ trả nhãn. Không có `predict_proba()`.

**Q14.** Vì sao MNB có thể kém MLP?  
→ MNB dùng thống kê đặc trưng đơn giản; MLP học quan hệ phi tuyến phức tạp.

**Q15.** Có phát hiện ảnh ngoài phân phối không?  
→ Không. Không có cơ chế từ chối dự đoán.

---

## 10. Checklist trước khi bảo vệ

- [ ] Gọi đúng **Multinomial Naive Bayes**, không nhầm Gaussian NB.
- [ ] Giải thích đúng prior, likelihood score và MAP.
- [ ] Hiểu công thức $\theta_{cj}=(T_{cj}+\alpha)/(\sum_r T_{cr}+d\alpha)$.
- [ ] Phân biệt tổng đặc trưng với trung bình đặc trưng.
- [ ] Biết `means_` lưu tổng pixel theo lớp.
- [ ] Giải thích `axis=0` trong `sum(axis=0)`.
- [ ] Hiểu broadcasting của `mean + alpha`.
- [ ] Hiểu phép nhân ma trận `X @ np.log(theta)`.
- [ ] Giải thích vì sao `log_posteriors` phải `.T`.
- [ ] Phân biệt chỉ số `argmax` và nhãn gốc trong `classes_`.
- [ ] Không mô tả log-score chưa chuẩn hóa là posterior đã chuẩn hóa.
- [ ] Không nhầm smoothing Multinomial với variance smoothing Gaussian.
- [ ] Không gán gradient descent/backpropagation cho mô hình.
- [ ] Không tuyên bố có `predict_proba()` hoặc Outlier Detection.
- [ ] Nêu được giới hạn khi áp dụng MNB cho pixel MNIST chuẩn hóa.

---

## 11. Kết luận

**Huấn luyện:** `fit()` xác định `classes_`, ước lượng $\hat{\pi}_c$ và $T_c$.

**Suy luận:** `multinomial_log_pdf()` áp dụng Laplace smoothing để tính $\theta_c$, rồi log-likelihood; `predict()` cộng log-prior, so sánh bằng `argmax`, trả nhãn gốc.

Kiến thức cốt lõi: định lý Bayes, giả định Multinomial, Laplace smoothing, nhân ma trận NumPy, Boolean indexing, broadcasting, chuyển vị và quy tắc MAP.