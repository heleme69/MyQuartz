

# Chặn dưới Cramér–Rao (CRLB)

## 1. Bản chất và mục tiêu

Trong bài toán ước lượng điểm, một ước lượng không chệch $W(\mathbf X)$ của hàm tham số $\tau(\theta)$ thỏa mãn:

$$
\mathbb E_\theta[W(\mathbf X)]=\tau(\theta).
$$

Trong số các ước lượng không chệch, phương sai càng nhỏ thì ước lượng càng tập trung quanh giá trị cần ước lượng.

**Bất đẳng thức Cramér–Rao (CRLB)** cung cấp một chặn dưới lý thuyết cho phương sai dựa trên lượng tin Fisher của mẫu:

$$
\operatorname{Var}_\theta(W)
\ge
\frac{[\tau'(\theta)]^2}{I_n(\theta)}.
$$

Vì vậy, hai bài toán quan trọng là:

- **Dạng 1 — Kiểm tra khả năng đạt CRLB:** Cho trước hàm $\tau(\theta)$ hoặc một ước lượng $W(\mathbf X)$; xác định liệu có ước lượng không chệch đạt CRLB hay không.
- **Dạng 2 — Tìm toàn bộ hàm có thể đạt CRLB:** Chưa biết hàm tham số cần ước lượng; tìm tất cả các hàm $g(\theta)$ sao cho tồn tại ước lượng không chệch đạt CRLB với mọi $\theta$ trong không gian tham số.

**Phân biệt hai ký hiệu:**

- $\tau(\theta)$: hàm tham số đã được xác định trong bài toán.
- $g(\theta)$: hàm tham số chưa biết, cần tìm trong bài toán xác định toàn bộ các hàm có ước lượng đạt CRLB.

Hai ký hiệu có cùng bản chất toán học; sự khác biệt chỉ nằm ở vai trò trong đề bài.

> [!obs] (Ý nghĩa của việc đạt CRLB)
> Một ước lượng không chệch đạt CRLB khi phương sai của nó bằng đúng chặn dưới Cramér–Rao.
>
> Đây là điều kiện đủ để kết luận ước lượng có phương sai nhỏ nhất trong lớp ước lượng không chệch, tức là một **UMVUE**.
>
> Tuy nhiên, chiều ngược lại không đúng nói chung: một UMVUE không nhất thiết đạt CRLB.
>
> CRLB có thể không đạt được bởi bất kỳ ước lượng không chệch nào, mặc dù UMVUE vẫn tồn tại.

---

## 2. Kiến thức và công cụ cần sử dụng

### 2.1. Điều kiện chính quy

> [!def] (Điều kiện chính quy - Regularity Conditions)
> Xét họ phân phối $\{f(x\mid\theta):\theta\in\Theta\}$ với tham số vô hướng.
>
> Các điều kiện chính quy được sử dụng gồm:
>
> - **(R0):** Không gian tham số $\Theta$ là một khoảng mở; giá của phân phối không phụ thuộc vào $\theta$; mật độ có các đạo hàm cần thiết.
> - **(R1):** Cho phép hoán đổi đạo hàm bậc nhất theo $\theta$ với tích phân của mật độ.
> - **(R2):** Cho phép hoán đổi đạo hàm bậc hai theo $\theta$ với tích phân của mật độ.
>
> Đối với một thống kê $W(\mathbf X)$, để đạo hàm kỳ vọng $\mathbb E_\theta[W]$ theo tham số, còn cần phép hoán đổi đạo hàm và tích phân có trọng số $W$ là hợp lệ.
>
> Các công thức CRLB được áp dụng khi $0<I_n(\theta)<\infty$ và các kỳ vọng, phương sai liên quan tồn tại.

**Lưu ý:** Điều kiện giá của phân phối không phụ thuộc tham số đặc biệt quan trọng. Với các mô hình có giá thay đổi theo $\theta$, không được tự động áp dụng các công thức CRLB chính quy.

### 2.2. Hàm điểm và lượng tin Fisher

> [!def] (Hàm điểm và Lượng tin Fisher)
> Cho mẫu $\mathbf X=(X_1,\ldots,X_n)$ có hàm hợp lý $L(\theta;\mathbf X)$.
>
> **Hàm log-hợp lý:**
>
> $$
> \ell(\theta;\mathbf X)=\ln L(\theta;\mathbf X).
> $$
>
> **Hàm điểm** (*Score function*):
>
> $$
> S_\theta(\mathbf X)
> =
> \frac{\partial}{\partial\theta}
> \ell(\theta;\mathbf X).
> $$
>
> **Lượng tin Fisher của mẫu:**
>
> $$
> I_n(\theta)
> =
> \operatorname{Var}_\theta(S_\theta(\mathbf X))
> =
> \mathbb E_\theta[S_\theta(\mathbf X)^2].
> $$
>
> Đẳng thức cuối sử dụng tính chất $\mathbb E_\theta[S_\theta]=0$ dưới các điều kiện chính quy.
>
> Với mẫu i.i.d.:
>
> $$
> I_n(\theta)=nI(\theta),
> $$
>
> trong đó $I(\theta)$ là lượng tin Fisher của một quan sát.

> [!lem] (Kỳ vọng của hàm điểm)
> Dưới các điều kiện chính quy thích hợp:
>
> $$
> \mathbb E_\theta[S_\theta(\mathbf X)]=0.
> $$
>
> Nếu $T(\mathbf X)$ là thống kê không phụ thuộc vào tham số và
>
> $$
> m(\theta)=\mathbb E_\theta[T(\mathbf X)],
> $$
>
> đồng thời phép lấy đạo hàm kỳ vọng hợp lệ, thì:
>
> $$
> m'(\theta)
> =
> \mathbb E_\theta[T(\mathbf X)S_\theta(\mathbf X)]
> =
> \operatorname{Cov}_\theta(T(\mathbf X),S_\theta(\mathbf X)).
> $$

> [!lem] (Dạng đạo hàm bậc hai của Lượng tin Fisher)
> Dưới các điều kiện chính quy (R0)–(R2):
>
> $$
> I_n(\theta)
> =
> -\mathbb E_\theta
> \left[
> \frac{\partial^2}{\partial\theta^2}
> \ell(\theta;\mathbf X)
> \right].
> $$
>
> Công thức này thường giúp tính lượng tin Fisher nhanh hơn so với khai triển $\mathbb E_\theta[S_\theta^2]$.

### 2.3. Bất đẳng thức Cramér–Rao

> [!thm] (Bất đẳng thức Cramer-Rao - CRLB)
> Xét mô hình thỏa mãn các điều kiện chính quy và $0<I_n(\theta)<\infty$.
>
> Nếu $W(\mathbf X)$ là một ước lượng có phương sai hữu hạn và
>
> $$
> \mathbb E_\theta[W(\mathbf X)]=\tau(\theta),
> $$
>
> thì:
>
> $$
> \operatorname{Var}_\theta(W)
> \ge
> \frac{[\tau'(\theta)]^2}{I_n(\theta)}.
> $$
>
> Đặc biệt, nếu $W$ là ước lượng không chệch của chính $\theta$:
>
> $$
> \operatorname{Var}_\theta(W)
> \ge
> \frac1{I_n(\theta)}.
> $$

### 2.4. Điều kiện đạt dấu bằng

> [!thm] (Điều kiện đạt dấu đẳng thức trong CRLB)
> Dưới các điều kiện chính quy, một ước lượng không chệch $W(\mathbf X)$ của $\tau(\theta)$ đạt CRLB khi và chỉ khi $W-\tau(\theta)$ và hàm điểm $S_\theta$ có quan hệ tuyến tính hầu chắc chắn.
>
> Với trường hợp $\tau'(\theta)\ne0$, điều kiện có thể viết:
>
> $$
> S_\theta(\mathbf X)
> =
> a(\theta)[W(\mathbf X)-\tau(\theta)],
> $$
>
> trong đó $a(\theta)\ne0$.
>
> Đẳng thức phải đúng hầu chắc chắn theo $P_\theta$.
>
> Khi $\tau'(\theta)=0$, chặn dưới bằng $0$. Để đạt chặn dưới tại $\theta$, cần $\operatorname{Var}_\theta(W)=0$.

> [!cor] (Dạng Tường minh của Điều kiện Đạt Chặn dưới Cramér–Rao)
> Dưới các giả thiết của CRLB:
>
> $$
> W(\mathbf X)-\tau(\theta)
> =
> \frac{\tau'(\theta)}{I_n(\theta)}
> S_\theta(\mathbf X)
> $$
>
> là điều kiện cần và đủ để $W$ đạt CRLB.
>
> Công thức vẫn có ý nghĩa khi $\tau'(\theta)=0$.

> [!rem] (Phân biệt điều kiện cần và điều kiện đủ)
> Nếu giả sử một ước lượng đạt CRLB, có thể sử dụng điều kiện dấu bằng để **suy ra dạng bắt buộc** của ước lượng.
>
> Tuy nhiên, việc tìm được một biểu thức ứng viên chưa tự động chứng minh ứng viên đạt CRLB.
>
> Cần kiểm tra:
>
> - Công thức ước lượng không chứa tham số chưa biết.
> - Ước lượng không chệch đối với hàm tham số tương ứng.
> - Phương sai hữu hạn.
> - Điều kiện đạt dấu bằng hoặc đẳng thức phương sai với CRLB.
>
> Khi đã kiểm tra đầy đủ, mới có thể kết luận tính cần và đủ.

### 2.5. Các hệ quả hỗ trợ nhận diện

Các kết quả sau giúp nhận diện cấu trúc bài toán. Trong lời giải minh họa, những lập luận cần thiết sẽ được triển khai trực tiếp thay vì chỉ viện dẫn các hệ quả này.

> [!cor] (Lượng tin Fisher từ Hàm điểm Tuyến tính)
> Giả sử hàm điểm có dạng:
>
> $$
> S_\theta(\mathbf X)
> =
> a(\theta)[T(\mathbf X)-m(\theta)],
> $$
>
> trong đó:
>
> $$
> m(\theta)=\mathbb E_\theta[T(\mathbf X)],
> $$
>
> $a(\theta)\ne0$, $T$ có phương sai hữu hạn và các điều kiện chính quy được thỏa mãn.
>
> Khi đó:
>
> $$
> m'(\theta)
> =
> a(\theta)\operatorname{Var}_\theta(T),
> $$
>
> và:
>
> $$
> I_n(\theta)
> =
> a(\theta)m'(\theta)
> =
> a(\theta)^2\operatorname{Var}_\theta(T).
> $$
>
> Nếu $\operatorname{Var}_\theta(T)>0$, thì $m'(\theta)\ne0$.
>
> Ngoài ra:
>
> $$
> T(\mathbf X)-m(\theta)
> =
> \frac{m'(\theta)}{I_n(\theta)}
> S_\theta(\mathbf X).
> $$
>
> Vì vậy, $T$ là ước lượng không chệch đạt CRLB cho $m(\theta)$.

> [!cor] (Nhận diện Ước lượng Đạt CRLB từ Hàm điểm Tuyến tính)
> Xét mô hình một tham số chính quy trên khoảng mở liên thông $\Theta$, có cùng miền giá và mật độ dương trên miền đó.
>
> Giả sử:
>
> $$
> S_\theta(\mathbf X)
> =
> a(\theta)[T(\mathbf X)-m(\theta)],
> $$
>
> với $a(\theta)\ne0$, $m(\theta)=\mathbb E_\theta[T]$ và $\operatorname{Var}_\theta(T)>0$.
>
> Khi đó, toàn bộ các hàm khả vi có ước lượng không chệch, phương sai hữu hạn và đạt CRLB với mọi $\theta\in\Theta$ là:
>
> $$
> g(\theta)=c_0+c_1m(\theta),
> \qquad c_0,c_1\in\mathbb R.
> $$
>
> Ước lượng tương ứng:
>
> $$
> W(\mathbf X)=c_0+c_1T(\mathbf X).
> $$
>
> Trường hợp $c_1=0$ tương ứng với hàm hằng và ước lượng hằng.
>
> Kết luận về **toàn bộ các hàm** sử dụng thêm tính chất miền giá chung, tính không suy biến của $T$ và tính liên thông của không gian tham số.

---

## 3. Phương pháp giải hệ thống

### 3.1. Phương pháp chính: Phân tích hàm điểm và điều kiện đạt CRLB

Phương pháp này áp dụng cho cả bài toán **tìm toàn bộ hàm có thể đạt CRLB** lẫn bài toán **kiểm tra một hàm tham số đã cho**.

> [!obs] (Quy trình giải bài toán CRLB)
> **Bước 1. Xác định yêu cầu và tính hàm điểm.**
>
> Viết hàm hợp lý, log-hợp lý và đạo hàm:
>
> $$
> S_\theta(\mathbf X)
> =
> \frac{\partial}{\partial\theta}
> \ell(\theta;\mathbf X).
> $$
>
> Kiểm tra các điều kiện chính quy cần thiết.
>
> **Bước 2. Thiết lập điều kiện đạt CRLB.**
>
> Nếu đề yêu cầu tìm toàn bộ hàm tham số, gọi $g(\theta)$ là hàm chưa biết và giả sử tồn tại ước lượng không chệch $W(\mathbf X)$ đạt CRLB cho $g$.
>
> Với $g$ không hằng và tại các điểm $g'(\theta)\ne0$, áp dụng điều kiện:
>
> $$
> S_\theta(\mathbf X)
> =
> a(\theta)[W(\mathbf X)-g(\theta)].
> $$
>
> Nếu đề cho sẵn $\tau(\theta)$, thay $g$ bằng $\tau$ và tìm hoặc kiểm tra $W$.
>
> **Bước 3. Biến đổi để nhận diện thống kê.**
>
> Giải phương trình theo $W(\mathbf X)$.
>
> Nếu hàm điểm có dạng tuyến tính theo một thống kê $T(\mathbf X)$:
>
> $$
> S_\theta(\mathbf X)
> =
> A(\theta)T(\mathbf X)+B(\theta),
> $$
>
> thì biểu thức của $W$ cũng có dạng tuyến tính theo $T$.
>
> **Bước 4. Loại bỏ sự phụ thuộc vào tham số.**
>
> Do $W$ là thống kê, công thức tính $W$ không được phụ thuộc vào tham số chưa biết.
>
> Khi miền giá chung và $T$ không suy biến, so sánh các hệ số của $T$ và số hạng tự do để xác định dạng bắt buộc của $W$ và $g$.
>
> **Bước 5. Kiểm tra chiều đảo.**
>
> Với các ứng viên tìm được:
>
> 1. Tính $\mathbb E_\theta[W]$ để kiểm tra không chệch.
> 2. Tính $I_n(\theta)$ và $\operatorname{Var}_\theta(W)$.
> 3. So sánh với CRLB hoặc kiểm tra trực tiếp điều kiện dấu bằng.
>
> **Bước 6. Kết luận.**
>
> Phân biệt rõ kết quả về sự tồn tại, công thức ước lượng và tính đầy đủ của họ hàm tham số tìm được.

### 3.2. Trường hợp nhận diện nhanh: Hàm điểm tuyến tính đã được chuẩn hóa

Trong nhiều bài toán, hàm điểm có thể biến đổi ngay thành:

$$
S_\theta(\mathbf X)
=
a(\theta)[T(\mathbf X)-m(\theta)].
$$

Khi đó:

- $T(\mathbf X)$ là thống kê được nhận diện từ hàm điểm.
- $m(\theta)$ là hàm tham số cần kiểm tra bằng kỳ vọng của $T$.
- $a(\theta)$ là hệ số phụ thuộc tham số.

Có thể tính trực tiếp $m(\theta)=\mathbb E_\theta[T]$, sau đó nhận diện các ước lượng affine của $T$.

**Lưu ý:** Nếu ban đầu chỉ viết được:

$$
S_\theta(\mathbf X)
=
a(\theta)[T(\mathbf X)-b(\theta)],
$$

thì chưa nên tự động gọi $b(\theta)$ là kỳ vọng của $T$.

Dưới các điều kiện chính quy:

$$
0=\mathbb E_\theta[S_\theta]
=a(\theta)[\mathbb E_\theta[T]-b(\theta)].
$$

Vì $a(\theta)\ne0$, suy ra:

$$
b(\theta)=\mathbb E_\theta[T].
$$

Đây là bước kiểm tra ngắn gọn nhưng cần thiết khi nhận diện dạng chuẩn hóa.

### 3.3. Trường hợp riêng: Họ hàm mũ chính tắc

> [!rem] (Liên hệ giữa Họ Hàm Mũ, Thống kê Đủ và CRLB)
> Xét họ hàm mũ chính tắc một tham số:
>
> $$
> f(x\mid\eta)
> =
> \exp\{\eta T(x)-A(\eta)\}h(x),
> $$
>
> trong đó $\eta$ thuộc phần trong của không gian tham số tự nhiên và $\operatorname{Var}_\eta(T(X))>0$.
>
> Theo **Tính mô-men bằng cách lấy đạo hàm**:
>
> $$
> \mathbb E_\eta[T(X)]=A'(\eta),
> $$
>
> $$
> \operatorname{Var}_\eta(T(X))=A''(\eta).
> $$
>
> Với mẫu i.i.d. kích thước $n$, đặt:
>
> $$
> \overline T
> =
> \frac1n\sum_{i=1}^nT(X_i).
> $$
>
> Hàm điểm của mẫu là:
>
> $$
> S_\eta(\mathbf X)
> =
> n[\overline T-A'(\eta)].
> $$
>
> Vì:
>
> $$
> \mathbb E_\eta[\overline T]=A'(\eta),
> $$
>
> nên $\overline T$ là ước lượng không chệch của $A'(\eta)$.
>
> Đồng thời:
>
> $$
> I_n(\eta)=nA''(\eta),
> $$
>
> và:
>
> $$
> \operatorname{Var}_\eta(\overline T)
> =
> \frac{A''(\eta)}n
> =
> \frac{[A''(\eta)]^2}{I_n(\eta)}.
> $$
>
> Do đó, $\overline T$ đạt CRLB cho $A'(\eta)$.
>
> **Liên hệ với tính đủ và đầy đủ:**
>
> Theo **Tính Đầy đủ của Họ Hàm Mũ Chính Quy**, khi họ hàm mũ thỏa mãn các giả thiết về hạng đầy đủ và không gian tham số tự nhiên, thống kê tổng $\sum_iT(X_i)$ là đủ và đầy đủ.
>
> Vì $\overline T$ là biến đổi song ánh của thống kê tổng khi $n$ cố định, $\overline T$ cũng đủ và đầy đủ.
>
> Khi đó, ngoài việc đạt CRLB, $\overline T$ còn là UMVUE của $A'(\eta)$ theo **Định lý Lehmann–Scheffé**.
>
> **Phân biệt:** Tính đủ và đầy đủ không phải là điều kiện bắt buộc để một ước lượng đạt CRLB. Kết luận đạt CRLB ở trên đến từ cấu trúc hàm điểm và lượng tin Fisher.
>
> Với tham số ban đầu $\theta$ không phải tham số tự nhiên $\eta$, cần áp dụng quy tắc đạo hàm dây chuyền. Không được mặc nhiên sử dụng $S_\theta=n[\overline T-A'(\eta)]$.

---

## 4. Ví dụ minh họa

### 4.1. Dạng tìm toàn bộ hàm tham số có ước lượng không chệch đạt CRLB

> [!exm] (Tìm toàn bộ hàm tham số có ước lượng không chệch đạt CRLB)
> Cho mẫu ngẫu nhiên $X_1,\ldots,X_n$ độc lập cùng phân phối với mật độ:
>
> $$
> f(x\mid\theta)
> =
> \begin{cases}
> \theta x^{\theta-1},&0<x<1,\\
> 0,&\text{ngược lại},
> \end{cases}
> \qquad\theta>0.
> $$
>
> Xác định tất cả các hàm $g(\theta)$ sao cho tồn tại một ước lượng không chệch $W(\mathbf X)$ đạt CRLB với mọi $\theta>0$. Tìm các ước lượng tương ứng.

> [!ans]  
> 
> **Bước 1. Tính hàm điểm và kiểm tra điều kiện chính quy.**
> 
> Vì các quan sát độc lập cùng phân phối, hàm hợp lý là:
> 
> $$
> L(\theta;\mathbf x)
> =
> \prod_{i=1}^n\theta x_i^{\theta-1}
> =
> \theta^n\prod_{i=1}^nx_i^{\theta-1}.
> $$
> 
> Lấy logarit:
> 
> $$
> \ell(\theta;\mathbf x)
> =
> n\ln\theta
> +
> (\theta-1)\sum_{i=1}^n\ln x_i.
> $$
> 
> Đạo hàm theo $\theta$:
> 
> $$
> S_\theta(\mathbf X)
> =
> \frac n\theta+\sum_{i=1}^n\ln X_i.
> $$
> 
> Đạo hàm bậc hai:
> 
> $$
> \frac{\partial^2\ell}{\partial\theta^2}
> =
> -\frac n{\theta^2}.
> $$
> 
> Do $\Theta=(0,\infty)$ là khoảng mở, miền giá $(0,1)^n$ không phụ thuộc $\theta$, và các đạo hàm theo tham số tồn tại, mô hình thỏa mãn các điều kiện chính quy cần thiết.
> 
> Theo dạng đạo hàm bậc hai của lượng tin Fisher:
> 
> $$
> I_n(\theta)
> =
> -\mathbb E_\theta
> \left[
> \frac{\partial^2\ell}{\partial\theta^2}
> \right]
> =
> \frac n{\theta^2}.
> $$
> 
> **Bước 2. Thiết lập điều kiện cần để đạt CRLB.**
> 
> Đề yêu cầu tìm những hàm $g(\theta)$ chưa biết có thể được ước lượng không chệch và đạt CRLB.
> 
> Giả sử tồn tại một ước lượng $W(\mathbf X)$ sao cho:
> 
> $$
> \mathbb E_\theta[W(\mathbf X)]=g(\theta),
> $$
> 
> và:
> 
> $$
> \operatorname{Var}_\theta(W)
> =
> \frac{[g'(\theta)]^2}{I_n(\theta)}
> $$
> 
> với mọi $\theta>0$.
> 
> Trước hết xét trường hợp $g$ không hằng.
> 
> Tại những giá trị $\theta$ mà $g'(\theta)\ne0$, theo điều kiện đạt dấu đẳng thức trong CRLB, tồn tại $a(\theta)\ne0$ sao cho:
> 
> $$
> S_\theta(\mathbf X)
> =
> a(\theta)[W(\mathbf X)-g(\theta)].
> $$
> 
> Thay biểu thức hàm điểm:
> 
> $$
> \frac n\theta+\sum_{i=1}^n\ln X_i
> =
> a(\theta)[W(\mathbf X)-g(\theta)].
> $$
> 
> Giải theo $W(\mathbf X)$:
> 
> $$
> W(\mathbf X)
> =
> g(\theta)
> +
> \frac n{\theta a(\theta)}
> +
> \frac1{a(\theta)}
> \sum_{i=1}^n\ln X_i.
> $$
> 
> Đặt:
> 
> $$
> T(\mathbf X)=\sum_{i=1}^n\ln X_i.
> $$
> 
> Khi đó:
> 
> $$
> W(\mathbf X)
> =
> \frac1{a(\theta)}T(\mathbf X)
> +
> \left[
> g(\theta)+\frac n{\theta a(\theta)}
> \right].
> \tag{1}
> $$
> 
> **Bước 3. Xác định dạng bắt buộc của $g(\theta)$.**
> 
> Theo định nghĩa, $W(\mathbf X)$ là thống kê, nên công thức của nó không được chứa tham số chưa biết $\theta$.
> 
> Mặt khác, $T(\mathbf X)$ không suy biến và các phân phối có cùng miền giá $(0,1)^n$ với mật độ dương.
> 
> Vì vậy, biểu thức tuyến tính theo $T$ trong (1) phải có các hệ số không đổi theo $\theta$.
> 
> Cụ thể, đặt:
> 
> $$
> \frac1{a(\theta)}=c_1
> $$
> 
> và:
> 
> $$
> g(\theta)+\frac{nc_1}{\theta}=c_0,
> $$
> 
> trong đó $c_0,c_1$ là các hằng số thực.
> 
> Suy ra:
> 
> $$
> g(\theta)=c_0-\frac{nc_1}{\theta}.
> $$
> 
> Đồng thời:
> 
> $$
> W(\mathbf X)
> =
> c_0+c_1\sum_{i=1}^n\ln X_i.
> $$
> 
> Để thấy rõ vì sao các hệ số phải không đổi, giả sử tại hai giá trị tham số $\theta_1,\theta_2$, ta có hai biểu diễn của cùng thống kê $W$:
> 
> $$
> W(\mathbf X)=b_1T(\mathbf X)+d_1,
> $$
> 
> $$
> W(\mathbf X)=b_2T(\mathbf X)+d_2.
> $$
> 
> Do hai phân phối có cùng miền giá và mật độ dương, hai biểu thức bằng nhau hầu chắc chắn trên cùng miền đó. Suy ra:
> 
> $$
> (b_1-b_2)T(\mathbf X)=d_2-d_1.
> $$
> 
> Vì $T$ không suy biến:
> 
> $$
> b_1=b_2,\qquad d_1=d_2.
> $$
> 
> Do đó, các hệ số không thể thay đổi theo $\theta$.
> 
> **Bước 4. Xử lý trường hợp hàm hằng.**
> 
> Nếu:
> 
> $$
> g(\theta)=c_0,
> $$
> 
> thì:
> 
> $$
> g'(\theta)=0.
> $$
> 
> CRLB bằng $0$.
> 
> Chọn:
> 
> $$
> W(\mathbf X)=c_0.
> $$
> 
> Khi đó:
> 
> $$
> \mathbb E_\theta[W]=c_0=g(\theta),
> $$
> 
> và:
> 
> $$
> \operatorname{Var}_\theta(W)=0.
> $$
> 
> Vậy các hàm hằng cũng có ước lượng không chệch đạt CRLB.
> 
> Gộp với trường hợp trước, các hàm ứng viên có dạng:
> 
> $$
> g(\theta)=c_0-\frac{nc_1}{\theta},
> \qquad c_0,c_1\in\mathbb R.
> $$
> 
> **Bước 5. Kiểm tra chiều đảo.**
> 
> Ta cần chứng minh mọi hàm vừa tìm được đều có ước lượng không chệch đạt CRLB.
> 
> Trước hết, tính kỳ vọng và phương sai của $\ln X_i$.
> 
> Từ hàm điểm của một quan sát:
> 
> $$
> S_\theta(X_i)=\frac1\theta+\ln X_i.
> $$
> 
> Theo tính chất kỳ vọng của hàm điểm:
> 
> $$
> \mathbb E_\theta[S_\theta(X_i)]=0.
> $$
> 
> Do đó:
> 
> $$
> \frac1\theta+\mathbb E_\theta[\ln X_i]=0,
> $$
> 
> suy ra:
> 
> $$
> \mathbb E_\theta[\ln X_i]=-\frac1\theta.
> $$
> 
> Tiếp theo, vì:
> 
> $$
> I(\theta)=\frac1{\theta^2},
> $$
> 
> và cộng hằng số không làm thay đổi phương sai:
> 
> $$
> \operatorname{Var}_\theta(\ln X_i)
> =
> \operatorname{Var}_\theta(S_\theta(X_i))
> =
> \frac1{\theta^2}.
> $$
> 
> Xét ước lượng:
> 
> $$
> W(\mathbf X)
> =
> c_0+c_1\sum_{i=1}^n\ln X_i.
> $$
> 
> Kỳ vọng:
> 
> $$
> \begin{aligned}
> \mathbb E_\theta[W]
> &=
> c_0+c_1\sum_{i=1}^n
> \mathbb E_\theta[\ln X_i]\\
> &=
> c_0-\frac{nc_1}{\theta}\\
> &=
> g(\theta).
> \end{aligned}
> $$
> 
> Vậy $W$ không chệch.
> 
> Do các quan sát độc lập:
> 
> $$
> \begin{aligned}
> \operatorname{Var}_\theta(W)
> &=
> c_1^2
> \operatorname{Var}_\theta
> \left(\sum_{i=1}^n\ln X_i\right)\\
> &=
> c_1^2\sum_{i=1}^n
> \operatorname{Var}_\theta(\ln X_i)\\
> &=
> \frac{nc_1^2}{\theta^2}.
> \end{aligned}
> $$
> 
> Mặt khác:
> 
> $$
> g'(\theta)=\frac{nc_1}{\theta^2}.
> $$
> 
> Chặn dưới Cramér–Rao:
> 
> $$
> \begin{aligned}
> \frac{[g'(\theta)]^2}{I_n(\theta)}
> &=
> \frac{\left(\frac{nc_1}{\theta^2}\right)^2}
> {\frac n{\theta^2}}\\
> &=
> \frac{nc_1^2}{\theta^2}.
> \end{aligned}
> $$
> 
> Vì:
> 
> $$
> \operatorname{Var}_\theta(W)
> =
> \frac{[g'(\theta)]^2}{I_n(\theta)},
> $$
> 
> nên $W$ đạt CRLB với mọi $\theta>0$.
> 
> **Kết luận**
> 
> Toàn bộ các hàm cần tìm là:
> 
> $$
> \boxed{
> g(\theta)=c_0-\frac{nc_1}{\theta},
> \qquad c_0,c_1\in\mathbb R.
> }
> $$
> 
> Các ước lượng không chệch đạt CRLB tương ứng:
> 
> $$
> \boxed{
> W(\mathbf X)
> =
> c_0+c_1\sum_{i=1}^n\ln X_i.
> }
> $$
> 
> Có thể đặt $a=c_0$ và $b=-nc_1$ để viết tương đương:
> 
> $$
> \boxed{
> g(\theta)=a+\frac b\theta,
> \qquad
> W(\mathbf X)
> =
> a-\frac b n\sum_{i=1}^n\ln X_i.
> }
> $$
> 
> Trong đó $a,b\in\mathbb R$.
> 
> Vì mọi ước lượng trên đều không chệch và đạt CRLB, chúng cũng là UMVUE của các hàm tham số tương ứng.

---

### 4.2. Dạng kiểm tra một hàm tham số đã cho có ước lượng đạt CRLB hay không

> [!exm] (Kiểm tra khả năng đạt CRLB đối với một hàm tham số cho trước)
> Cho mẫu ngẫu nhiên $X_1,\ldots,X_n$ độc lập cùng phân phối:
>
> $$
> X_i\sim\mathcal N(\mu,\sigma^2),
> $$
>
> trong đó $\sigma^2>0$ đã biết và $\mu\in\mathbb R$ chưa biết.
>
> Xét hai hàm:
>
> $$
> \tau_1(\mu)=\mu,
> \qquad
> \tau_2(\mu)=\mu^2.
> $$
>
> Xác định liệu mỗi hàm có ước lượng không chệch đạt CRLB với mọi $\mu\in\mathbb R$ hay không.

> [!ans]
> **Bước 1. Tính hàm điểm và lượng tin Fisher.**
> 
> Hàm log-hợp lý:
> 
> $$
> \ell(\mu;\mathbf X)
> =
> -\frac n2\ln(2\pi\sigma^2)
> -\frac1{2\sigma^2}
> \sum_{i=1}^n(X_i-\mu)^2.
> $$
> 
> Đạo hàm:
> 
> $$
> S_\mu(\mathbf X)
> =
> \frac1{\sigma^2}\sum_{i=1}^n(X_i-\mu)
> =
> \frac n{\sigma^2}(\overline X-\mu).
> $$
> 
> Đạo hàm bậc hai:
> 
> $$
> \frac{\partial^2\ell}{\partial\mu^2}
> =
> -\frac n{\sigma^2}.
> $$
> 
> Do đó:
> 
> $$
> I_n(\mu)=\frac n{\sigma^2}.
> $$
> 
> **Bước 2. Xét hàm $\tau_1(\mu)=\mu$.**
> 
> Ta có:
> 
> $$
> \tau_1'(\mu)=1.
> $$
> 
> Chặn dưới Cramér–Rao:
> 
> $$
> \frac{[\tau_1'(\mu)]^2}{I_n(\mu)}
> =
> \frac{\sigma^2}{n}.
> $$
> 
> Xét ước lượng trung bình mẫu:
> 
> $$
> W_1(\mathbf X)=\overline X.
> $$
> 
> Vì:
> 
> $$
> \mathbb E_\mu[\overline X]=\mu,
> $$
> 
> nên $W_1$ không chệch.
> 
> Mặt khác:
> 
> $$
> \operatorname{Var}_\mu(\overline X)
> =
> \frac{\sigma^2}{n}.
> $$
> 
> Suy ra:
> 
> $$
> \operatorname{Var}_\mu(W_1)
> =
> \frac{[\tau_1'(\mu)]^2}{I_n(\mu)}.
> $$
> 
> Vậy $\overline X$ đạt CRLB cho $\mu$.
> 
> **Bước 3. Xét hàm $\tau_2(\mu)=\mu^2$.**
> 
> Giả sử tồn tại ước lượng không chệch $W_2(\mathbf X)$ đạt CRLB cho $\mu^2$ với mọi $\mu\in\mathbb R$.
> 
> Khi đó:
> 
> $$
> \mathbb E_\mu[W_2]=\mu^2.
> $$
> 
> Với $\mu\ne0$, điều kiện đạt dấu bằng trong CRLB cho biết tồn tại $a(\mu)\ne0$ sao cho:
> 
> $$
> S_\mu(\mathbf X)
> =
> a(\mu)[W_2(\mathbf X)-\mu^2].
> $$
> 
> Thay hàm điểm:
> 
> $$
> \frac n{\sigma^2}(\overline X-\mu)
> =
> a(\mu)[W_2(\mathbf X)-\mu^2].
> $$
> 
> Giải theo $W_2$:
> 
> $$
> W_2(\mathbf X)
> =
> \frac{n}{\sigma^2a(\mu)}\overline X
> +
> \left[
> \mu^2-\frac{n\mu}{\sigma^2a(\mu)}
> \right].
> \tag{1}
> $$
> 
> Vì $W_2$ là thống kê không phụ thuộc tham số và $\overline X$ không suy biến, các hệ số trong (1) phải không đổi theo $\mu$.
> 
> Đặt:
> 
> $$
> \frac{n}{\sigma^2a(\mu)}=c_1.
> $$
> 
> Khi đó:
> 
> $$
> W_2(\mathbf X)
> =
> c_1\overline X+\mu^2-c_1\mu.
> $$
> 
> Số hạng tự do cũng phải là hằng số, tức:
> 
> $$
> \mu^2-c_1\mu=c_0
> $$
> 
> với mọi $\mu\ne0$.
> 
> Nhưng hàm $\mu^2-c_1\mu$ không thể là hằng số trên một khoảng mở, vì đạo hàm của nó là:
> 
> $$
> 2\mu-c_1,
> $$
> 
> không thể bằng $0$ với mọi $\mu$.
> 
> Điều này mâu thuẫn với giả thiết tồn tại $W_2$ đạt CRLB với mọi $\mu$.
> 
> **Kết luận**
> 
> - Hàm $\tau_1(\mu)=\mu$ có ước lượng không chệch đạt CRLB là $\overline X$.
> - Hàm $\tau_2(\mu)=\mu^2$ không có ước lượng không chệch đạt CRLB đồng thời với mọi $\mu\in\mathbb R$.
> 
> [!rem] (Không đạt CRLB không đồng nghĩa với không có ước lượng không chệch)
> Trong ví dụ trên, hàm $\mu^2$ vẫn có ước lượng không chệch:
>
> $$
> U(\mathbf X)
> =
> \overline X^2-\frac{\sigma^2}{n}.
> $$
>
> Thật vậy:
>
> $$
> \mathbb E_\mu[\overline X^2]
> =
> \operatorname{Var}_\mu(\overline X)
> +[\mathbb E_\mu(\overline X)]^2
> =
> \frac{\sigma^2}{n}+\mu^2.
> $$
>
> Do đó:
>
> $$
> \mathbb E_\mu[U]=\mu^2.
> $$
>
> Tuy nhiên, $U$ không đạt CRLB với mọi $\mu$.
>
> Đây là sự khác biệt giữa **tồn tại ước lượng không chệch** và **tồn tại ước lượng không chệch đạt CRLB**.

---

### 4.3. Dạng nhận diện nhanh từ họ hàm mũ chính tắc

> [!exm] (Ước lượng đạt CRLB trong họ phân phối mũ)
> Cho mẫu ngẫu nhiên $X_1,\ldots,X_n$ độc lập cùng phân phối với mật độ:
>
> $$
> f(x\mid\theta)
> =
> \theta e^{-\theta x},
> \qquad x>0,\quad\theta>0.
> $$
>
> Tìm một ước lượng không chệch đạt CRLB cho hàm:
>
> $$
> \tau(\theta)=\frac1\theta.
> $$

> [!ans]
> **Bước 1. Nhận diện cấu trúc họ hàm mũ.**
> 
> Ta viết:
> 
> $$
> f(x\mid\theta)
> =
> \exp\{-\theta x+\ln\theta\},
> \qquad x>0.
> $$
> 
> Đặt tham số tự nhiên:
> 
> $$
> \eta=-\theta<0.
> $$
> 
> Khi đó:
> 
> $$
> f(x\mid\eta)
> =
> \exp\{\eta x-A(\eta)\},
> $$
> 
> với:
> 
> $$
> T(x)=x,
> \qquad
> A(\eta)=-\ln(-\eta).
> $$
> 
> Theo tính chất mô-men của họ hàm mũ chính tắc:
> 
> $$
> \mathbb E_\eta[X_i]
> =
> A'(\eta)
> =
> -\frac1\eta
> =
> \frac1\theta.
> $$
> 
> Vì vậy, trung bình mẫu:
> 
> $$
> W(\mathbf X)=\overline X
> $$
> 
> là một ứng viên ước lượng không chệch của $1/\theta$.
> 
> **Bước 2. Tính hàm điểm theo tham số ban đầu $\theta$.**
> 
> Hàm log-hợp lý:
> 
> $$
> \ell(\theta;\mathbf X)
> =
> n\ln\theta-\theta\sum_{i=1}^nX_i.
> $$
> 
> Hàm điểm:
> 
> $$
> S_\theta(\mathbf X)
> =
> \frac n\theta-\sum_{i=1}^nX_i.
> $$
> 
> Viết theo trung bình mẫu:
> 
> $$
> S_\theta(\mathbf X)
> =
> -n\left(\overline X-\frac1\theta\right).
> $$
> 
> Do đó, hàm điểm có quan hệ tuyến tính trực tiếp với sai lệch của ước lượng $\overline X$ so với giá trị cần ước lượng $1/\theta$.
> 
> **Bước 3. Kiểm tra tính không chệch.**
> 
> Vì:
> 
> $$
> \mathbb E_\theta[X_i]=\frac1\theta,
> $$
> 
> nên:
> 
> $$
> \mathbb E_\theta[\overline X]
> =
> \frac1n\sum_{i=1}^n\mathbb E_\theta[X_i]
> =
> \frac1\theta
> =
> \tau(\theta).
> $$
> 
> Vậy $\overline X$ không chệch.
> 
> **Bước 4. Kiểm tra điều kiện đạt CRLB.**
> 
> Từ hàm log-hợp lý:
> 
> $$
> \frac{\partial^2\ell}{\partial\theta^2}
> =
> -\frac n{\theta^2}.
> $$
> 
> Suy ra:
> 
> $$
> I_n(\theta)=\frac n{\theta^2}.
> $$
> 
> Mặt khác:
> 
> $$
> \tau'(\theta)=-\frac1{\theta^2}.
> $$
> 
> Do đó:
> 
> $$
> \frac{\tau'(\theta)}{I_n(\theta)}
> =
> \frac{-1/\theta^2}{n/\theta^2}
> =
> -\frac1n.
> $$
> 
> Nhân hệ số này với hàm điểm:
> 
> $$
> \begin{aligned}
> \frac{\tau'(\theta)}{I_n(\theta)}
> S_\theta(\mathbf X)
> &=
> -\frac1n
> \left(
> \frac n\theta-\sum_{i=1}^nX_i
> \right)\\
> &=
> \overline X-\frac1\theta\\
> &=
> W(\mathbf X)-\tau(\theta).
> \end{aligned}
> $$
> 
> Đẳng thức đạt CRLB được thỏa mãn.
> 
> **Kết luận**
> 
> Ước lượng:
> 
> $$
> \boxed{
> W(\mathbf X)=\overline X
> }
> $$
> 
> là ước lượng không chệch đạt CRLB cho:
> 
> $$
> \boxed{
> \tau(\theta)=\frac1\theta.
> }
> $$

> [!rem] (Ưu điểm của nhận diện họ hàm mũ)
> Việc đưa mật độ về dạng họ hàm mũ giúp nhận diện nhanh thống kê cần xét và tính kỳ vọng thông qua đạo hàm của $A(\eta)$.
>
> Tuy nhiên, kết luận đạt CRLB vẫn được kiểm tra trực tiếp bằng hàm điểm và lượng tin Fisher.
>
> Do đó, cách giải không phụ thuộc vào việc sử dụng trước một hệ quả mở rộng về toàn bộ các hàm có thể đạt CRLB.

---

## 5. Tổng hợp cách nhận diện và lựa chọn hướng giải

| Yêu cầu bài toán | Hướng xử lý |
|---|---|
| Cho trước $\tau(\theta)$, yêu cầu tính CRLB | Tính $I_n(\theta)$ rồi áp dụng bất đẳng thức |
| Cho trước $W(\mathbf X)$, hỏi có đạt CRLB không | Kiểm tra không chệch và so sánh phương sai với CRLB |
| Cho trước $\tau(\theta)$, hỏi có tồn tại ước lượng đạt CRLB không | Dùng điều kiện dấu bằng để suy ra dạng bắt buộc của $W$ |
| Tìm tất cả $g(\theta)$ có ước lượng đạt CRLB | Giả sử tồn tại cặp $(g,W)$, phân tích hàm điểm và so sánh hệ số |
| Hàm điểm tuyến tính theo một thống kê | Ưu tiên nhận diện thống kê đó và kỳ vọng tương ứng |
| Mật độ thuộc họ hàm mũ chính tắc | Dùng $A'(\eta)$, $A''(\eta)$ để nhận diện nhanh kỳ vọng và phương sai |

### 5.1. Những điểm cần kiểm tra khi kết luận

> [!rem] (Các lưu ý về điều kiện đạt CRLB)
> **1. Không nhầm tham số với thống kê.**
>
> Một ước lượng $W(\mathbf X)$ có thể có phân phối phụ thuộc $\theta$, nhưng công thức tính $W$ từ dữ liệu không được chứa tham số chưa biết.
>
> **2. Không bỏ qua trường hợp hàm hằng.**
>
> Nếu $g'(\theta)=0$ với mọi $\theta$ trên khoảng liên thông, thì $g$ là hàm hằng. Ước lượng hằng tương ứng có phương sai $0$ và đạt CRLB.
>
> **3. Không đồng nhất điều kiện cần với kết luận tồn tại.**
>
> Việc suy ra một dạng bắt buộc của $W$ chưa đủ. Cần chứng minh chiều đảo.
>
> **4. Phân biệt đạt CRLB tại một điểm và trên toàn bộ không gian tham số.**
>
> Một ước lượng có thể đạt chặn dưới tại một giá trị tham số nhưng không đạt với mọi giá trị.
>
> **5. Không suy ra CRLB từ tính đủ.**
>
> Một thống kê đủ không nhất thiết là ước lượng không chệch, cũng không tự động đạt CRLB.
>
> **6. Không đồng nhất UMVUE với ước lượng đạt CRLB.**
>
> Đạt CRLB là một điều kiện đủ để có UMVUE, nhưng không phải điều kiện cần.
>
> **7. Kiểm tra tính chính quy trước khi sử dụng các công thức Fisher.**
>
> Đặc biệt, với các phân phối có miền giá phụ thuộc tham số, cần xem xét riêng các điều kiện của CRLB.

### 5.2. Sơ đồ tư duy giải bài

$$
\text{Mật độ mẫu}
\longrightarrow
\text{Log-hợp lý}
\longrightarrow
\text{Hàm điểm}
$$

$$
\Downarrow
$$

$$
\text{Điều kiện đạt dấu bằng CRLB}
$$

$$
\Downarrow
$$

$$
\text{Nhận diện thống kê và dạng hàm tham số}
$$

$$
\Downarrow
$$

$$
\text{Kiểm tra không chệch và phương sai}
$$

$$
\Downarrow
$$

$$
\text{Kết luận đạt CRLB}
$$

**Nguyên tắc cốt lõi:** Hàm điểm không chỉ giúp tính lượng tin Fisher mà còn chứa thông tin về **cấu trúc của những ước lượng có thể đạt CRLB**. Khi hàm điểm tuyến tính theo một thống kê, điều kiện đạt dấu bằng cho phép khai thác trực tiếp cấu trúc đó để tìm hoặc kiểm tra ước lượng hiệu quả.


# Xây dựng UMVUE bằng Rao–Blackwell và Lehmann–Scheffé

## 1. Tổng quan về bài toán xây dựng UMVUE

Cho mẫu ngẫu nhiên $\mathbf X=(X_1,\ldots,X_n)$ có phân phối phụ thuộc tham số $\theta\in\Theta$. Ta muốn ước lượng một hàm tham số $\tau(\theta)$.

Một thống kê $W(\mathbf X)$ được gọi là **ước lượng không chệch** của $\tau(\theta)$ nếu

$$
\mathbb E_\theta[W(\mathbf X)]=\tau(\theta),
\qquad \forall\theta\in\Theta.
$$

Trong tất cả các ước lượng không chệch có phương sai hữu hạn của $\tau(\theta)$, ta tìm ước lượng có phương sai nhỏ nhất tại **mọi** giá trị của $\theta$.

> [!def] (Ước lượng không chệch tốt nhất — UMVUE)
> Ước lượng không chệch $W^\star$ của $\tau(\theta)$ được gọi là **UMVUE** (*Uniformly Minimum Variance Unbiased Estimator*) nếu
>
> $$
> \operatorname{Var}_\theta(W^\star)
> \leq
> \operatorname{Var}_\theta(W)
> $$
>
> với mọi $\theta\in\Theta$ và mọi ước lượng không chệch $W$ có phương sai hữu hạn của cùng $\tau(\theta)$.

Có ba hướng tiếp cận:

1. **CRLB:** Chứng minh ước lượng không chệch đạt chặn dưới Cramér–Rao.
2. **Rao–Blackwell:** Điều kiện hóa một ước lượng không chệch theo thống kê đủ để giảm phương sai.
3. **Lehmann–Scheffé:** Chứng minh một ước lượng không chệch là hàm của thống kê đủ và đầy đủ.

> [!rem] (Quan hệ giữa CRLB và UMVUE)
> Nếu một ước lượng không chệch đạt CRLB thì nó là UMVUE.
>
> Tuy nhiên, **UMVUE không nhất thiết đạt CRLB**. Vì vậy, không thể kết luận một ước lượng không phải UMVUE chỉ vì phương sai của nó lớn hơn CRLB.
>
> Phương pháp Lehmann–Scheffé đặc biệt hữu ích trong những trường hợp CRLB không đạt được hoặc điều kiện chính quy không thỏa.

---

## 2. Thống kê đủ và thống kê đầy đủ

### 2.1. Thống kê đủ

> [!def] (Thống kê đủ)
> Thống kê $T(\mathbf X)$ được gọi là **đủ** (*sufficient*) cho tham số $\theta$ nếu phân phối có điều kiện của toàn bộ mẫu $\mathbf X$ khi biết $T(\mathbf X)=t$ không phụ thuộc $\theta$.

Trực giác: một khi đã biết $T$, phần thông tin còn lại trong mẫu không cung cấp thêm thông tin về $\theta$.

> [!thm] (Định lý phân tích nhân tử Fisher–Neyman)
> Giả sử họ phân phối có hàm mật độ hoặc hàm khối xác suất chung $f(\mathbf x\mid\theta)$ đối với một độ đo không phụ thuộc tham số.
>
> Thống kê $T(\mathbf X)$ đủ cho $\theta$ khi và chỉ khi có thể phân tích
>
> $$
> \boxed{
> f(\mathbf x\mid\theta)
> =
> g_\theta(T(\mathbf x))h(\mathbf x)
> }
> $$
>
> trong đó $h(\mathbf x)$ không phụ thuộc $\theta$.

**Quy trình xác định thống kê đủ:**

1. Viết hàm hợp lý $L(\theta;\mathbf x)$.
2. Gom các thành phần chứa $\theta$.
3. Xác định tổ hợp của dữ liệu xuất hiện cùng $\theta$.
4. Áp dụng định lý phân tích nhân tử.

> [!exm] (Thống kê đủ của phân phối Poisson)
> Cho $X_1,\ldots,X_n\overset{\mathrm{iid}}{\sim}\operatorname{Poisson}(\lambda)$.
>
> Hàm hợp lý:
>
> $$
> L(\lambda;\mathbf x)
> =
> \prod_{i=1}^n
> \frac{e^{-\lambda}\lambda^{x_i}}{x_i!}
> =
> e^{-n\lambda}
> \lambda^{\sum_i x_i}
> \prod_i\frac1{x_i!}.
> $$
>
> Đặt
>
> $$
> T=\sum_{i=1}^nX_i.
> $$
>
> Ta có
>
> $$
> L(\lambda;\mathbf x)
> =
> \underbrace{e^{-n\lambda}\lambda^{T(\mathbf x)}}_{g_\lambda(T)}
> \underbrace{\prod_i\frac1{x_i!}}_{h(\mathbf x)}.
> $$
>
> Theo Fisher–Neyman, $T=\sum_iX_i$ đủ cho $\lambda$.

### 2.2. Thống kê đầy đủ

> [!def] (Thống kê đầy đủ)
> Thống kê $T$ được gọi là **đầy đủ** (*complete*) đối với họ phân phối $\{P_\theta:\theta\in\Theta\}$ nếu
>
> $$
> \boxed{
> \mathbb E_\theta[u(T)]=0
> \quad\forall\theta\in\Theta
> \Longrightarrow
> u(T)=0\quad\text{hầu chắc chắn}
> }
> $$
>
> với mọi hàm đo được $u$ có kỳ vọng tồn tại.

Tính đầy đủ bảo đảm không tồn tại một hàm phi tầm thường của $T$ có kỳ vọng bằng $0$ với mọi tham số.

> [!lem] (Tính duy nhất của hàm không chệch theo thống kê đầy đủ)
> Nếu $T$ đầy đủ và
>
> $$
> \mathbb E_\theta[\phi_1(T)]
> =
> \mathbb E_\theta[\phi_2(T)]
> =
> \tau(\theta)
> $$
>
> với mọi $\theta$, thì
>
> $$
> \phi_1(T)=\phi_2(T)
> \quad\text{hầu chắc chắn}.
> $$

> [!prf]
> Đặt
>
> $$
> u(T)=\phi_1(T)-\phi_2(T).
> $$
>
> Khi đó
>
> $$
> \mathbb E_\theta[u(T)]
> =
> \tau(\theta)-\tau(\theta)=0
> $$
>
> với mọi $\theta$. Vì $T$ đầy đủ, suy ra $u(T)=0$ hầu chắc chắn.

> [!rem] (Phân biệt tính đủ và đầy đủ)
> - **Đủ:** liên quan đến lượng thông tin về tham số được giữ lại.
> - **Đầy đủ:** liên quan đến tính duy nhất của hàm có kỳ vọng cho trước.
>
> Một thống kê đủ không nhất thiết đầy đủ. Do đó, khi sử dụng Lehmann–Scheffé phải kiểm tra **cả hai tính chất**.

---

## 3. Họ hàm mũ và cách chứng minh tính đủ–đầy đủ

### 3.1. Dạng chính tắc của họ hàm mũ

> [!def] (Họ hàm mũ $k$ tham số)
> Một họ phân phối thuộc họ hàm mũ nếu mật độ có thể viết
>
> $$
> f(x\mid\boldsymbol\eta)
> =
> h(x)\exp\left\{
> \sum_{j=1}^k\eta_jt_j(x)
> -
> A(\boldsymbol\eta)
> \right\}.
> $$
>
> Trong đó:
> - $\boldsymbol\eta=(\eta_1,\ldots,\eta_k)$ là vector tham số tự nhiên.
> - $t_j(x)$ là các thống kê tự nhiên trên một quan sát.
> - $A(\boldsymbol\eta)$ là hàm chuẩn hóa logarit.
> - $h(x)$ không phụ thuộc tham số.

Với mẫu i.i.d., hàm hợp lý trở thành

$$
L(\boldsymbol\eta;\mathbf x)
=
\left[\prod_{i=1}^nh(x_i)\right]
\exp\left\{
\sum_{j=1}^k
\eta_j\sum_{i=1}^nt_j(x_i)
-
nA(\boldsymbol\eta)
\right\}.
$$

Do đó thống kê tự nhiên của mẫu là

$$
\boxed{
\mathbf T(\mathbf X)
=
\left(
\sum_{i=1}^nt_1(X_i),
\ldots,
\sum_{i=1}^nt_k(X_i)
\right).
}
$$

Theo Fisher–Neyman, $\mathbf T$ là thống kê đủ.

### 3.2. Định lý đầy đủ của họ hàm mũ

> [!thm] (Tính đủ và đầy đủ của họ hàm mũ chính quy)
> Xét họ hàm mũ hạng đầy đủ với thống kê tự nhiên $\mathbf T$.
>
> Nếu miền tham số tự nhiên chứa một tập mở của $\mathbb R^k$, thì $\mathbf T$ là thống kê **đủ và đầy đủ**.

Đây là cách chứng minh tính đầy đủ thường dùng nhất trong các bài toán UMVUE thuộc họ hàm mũ.

**Cấu trúc lập luận:**

1. Viết mật độ dưới dạng hàm mũ.
2. Xác định tham số tự nhiên $\boldsymbol\eta$.
3. Xác định miền giá trị của $\boldsymbol\eta$.
4. Kiểm tra miền này chứa một tập mở trong $\mathbb R^k$.
5. Kết luận thống kê tự nhiên của mẫu đủ và đầy đủ.

> [!rem] (Điều kiện dễ bị bỏ sót)
> Việc viết được mật độ dưới dạng hàm mũ chưa đủ để kết luận thống kê tự nhiên đầy đủ.
>
> Phải kiểm tra điều kiện về miền tham số tự nhiên. Đặc biệt, với họ hàm mũ nhiều tham số nhưng chỉ có một tham số thực sự tự do, miền tham số tự nhiên có thể là một đường cong trong $\mathbb R^k$ và không chứa tập mở.

### 3.3. Tính chất kỳ vọng và phương sai của họ hàm mũ

> [!lem] (Mô-men qua hàm chuẩn hóa)
> Xét họ hàm mũ một tham số
>
> $$
> f(x\mid\eta)
> =
> h(x)\exp\{\eta t(x)-A(\eta)\}.
> $$
>
> Khi các phép đạo hàm dưới dấu tích phân hợp lệ:
>
> $$
> \boxed{
> \mathbb E_\eta[t(X)]=A'(\eta)
> }
> $$
>
> và
>
> $$
> \boxed{
> \operatorname{Var}_\eta(t(X))=A''(\eta).
> }
> $$

> [!prf]
> Vì mật độ được chuẩn hóa,
>
> $$
> 1=\int h(x)e^{\eta t(x)-A(\eta)}\,dx.
> $$
>
> Đạo hàm theo $\eta$:
>
> $$
> 0=
> \int[t(x)-A'(\eta)]
> h(x)e^{\eta t(x)-A(\eta)}\,dx.
> $$
>
> Suy ra
>
> $$
> A'(\eta)=\mathbb E_\eta[t(X)].
> $$
>
> Tiếp tục đạo hàm hoặc sử dụng công thức đạo hàm kỳ vọng:
>
> $$
> A''(\eta)
> =
> \mathbb E_\eta[(t(X)-A'(\eta))^2]
> =
> \operatorname{Var}_\eta(t(X)).
> $$

### 3.4. Bảng thống kê đủ–đầy đủ của các phân phối thường gặp

| Phân phối | Tham số chưa biết | Thống kê đủ–đầy đủ |
|---|---|---|
| Bernoulli$(p)$ | $p$ | $\sum_iX_i$ |
| Binomial$(k,p)$ | $p$, $k$ biết | $\sum_iX_i$ |
| Poisson$(\lambda)$ | $\lambda$ | $\sum_iX_i$ |
| Exponential, rate $\lambda$ | $\lambda$ | $\sum_iX_i$ |
| Gamma$(\alpha,\text{rate }\lambda)$ | $\lambda$, $\alpha$ biết | $\sum_iX_i$ |
| $N(\mu,\sigma^2)$ | $\mu$, $\sigma^2$ biết | $\sum_iX_i$ |
| $N(\mu,\sigma^2)$ | $\mu,\sigma^2$ | $(\sum_iX_i,\sum_iX_i^2)$ |
| $f(x\mid\theta)=\theta x^{\theta-1}$, $0<x<1$ | $\theta$ | $\sum_i\log X_i$ |

> [!exm] (Phân phối chuẩn với phương sai đã biết)
> Cho $X_i\overset{\mathrm{iid}}{\sim}N(\mu,\sigma^2)$, trong đó $\sigma^2$ đã biết.
>
> $$
> L(\mu;\mathbf x)
> =
> (2\pi\sigma^2)^{-n/2}
> \exp\left[
> -\frac1{2\sigma^2}\sum_i(x_i-\mu)^2
> \right].
> $$
>
> Khai triển:
>
> $$
> L(\mu;\mathbf x)
> =
> h(\mathbf x)
> \exp\left\{
> \frac{\mu}{\sigma^2}\sum_i x_i
> -
> \frac{n\mu^2}{2\sigma^2}
> \right\}.
> $$
>
> Tham số tự nhiên
>
> $$
> \eta=\frac{\mu}{\sigma^2}\in\mathbb R.
> $$
>
> Vì $\mathbb R$ là tập mở, $T=\sum_iX_i$ đủ và đầy đủ cho $\mu$.
>
> Do $\bar X=T/n$ là phép biến đổi song ánh của $T$, $\bar X$ cũng đủ và đầy đủ.

---

## 4. Định lý Rao–Blackwell

### 4.1. Kỳ vọng có điều kiện và phương sai toàn phần

> [!lem] (Kỳ vọng lặp)
> Với $W$ khả tích:
>
> $$
> \boxed{
> \mathbb E_\theta[\mathbb E_\theta(W\mid T)]
> =
> \mathbb E_\theta[W].
> }
> $$

> [!lem] (Công thức phương sai toàn phần)
> Với $W$ có phương sai hữu hạn:
>
> $$
> \boxed{
> \operatorname{Var}_\theta(W)
> =
> \mathbb E_\theta[\operatorname{Var}_\theta(W\mid T)]
> +
> \operatorname{Var}_\theta(\mathbb E_\theta[W\mid T]).
> }
> $$

> [!prf]
> Đặt $m(T)=\mathbb E(W\mid T)$.
>
> Viết
>
> $$
> W-\mathbb EW
> =
> [W-m(T)]+[m(T)-\mathbb EW].
> $$
>
> Bình phương và lấy kỳ vọng. Số hạng chéo bằng $0$ vì
>
> $$
> \mathbb E[W-m(T)\mid T]=0.
> $$
>
> Hai số hạng còn lại lần lượt bằng
>
> $$
> \mathbb E[\operatorname{Var}(W\mid T)]
> $$
>
> và
>
> $$
> \operatorname{Var}(m(T)).
> $$
>
> Suy ra công thức.

Vì phương sai có điều kiện không âm:

$$
\boxed{
\operatorname{Var}_\theta(\mathbb E_\theta[W\mid T])
\leq
\operatorname{Var}_\theta(W).
}
$$

Dấu bằng xảy ra khi và chỉ khi

$$
\operatorname{Var}_\theta(W\mid T)=0
\quad\text{hầu chắc chắn},
$$

tức $W$ đã là một hàm của $T$ hầu chắc chắn.

### 4.2. Phát biểu định lý Rao–Blackwell

> [!thm] (Định lý Rao–Blackwell)
> Giả sử:
>
> - $W(\mathbf X)$ là ước lượng không chệch của $\tau(\theta)$ và có phương sai hữu hạn.
> - $T(\mathbf X)$ là thống kê đủ cho $\theta$.
>
> Đặt
>
> $$
> \boxed{
> \phi(T)=\mathbb E_\theta[W\mid T].
> }
> $$
>
> Khi đó:
>
> $$
> \mathbb E_\theta[\phi(T)]=\tau(\theta)
> $$
>
> và
>
> $$
> \operatorname{Var}_\theta(\phi(T))
> \leq
> \operatorname{Var}_\theta(W),
> \qquad\forall\theta.
> $$
>
> Do tính đủ của $T$, $\phi(T)$ có thể được biểu diễn mà không phụ thuộc tham số chưa biết.

> [!prf]
> Từ kỳ vọng lặp:
>
> $$
> \mathbb E_\theta[\phi(T)]
> =
> \mathbb E_\theta[\mathbb E_\theta(W\mid T)]
> =
> \mathbb E_\theta W
> =
> \tau(\theta).
> $$
>
> Từ phương sai toàn phần:
>
> $$
> \operatorname{Var}_\theta(W)
> =
> \operatorname{Var}_\theta(\phi(T))
> +
> \mathbb E_\theta[\operatorname{Var}_\theta(W\mid T)]
> \geq
> \operatorname{Var}_\theta(\phi(T)).
> $$
>
> Do $T$ đủ, phân phối có điều kiện của mẫu khi biết $T$ không phụ thuộc $\theta$, nên $\phi(T)$ là một thống kê hợp lệ.

> [!rem] (Giới hạn của Rao–Blackwell)
> Rao–Blackwell chỉ bảo đảm $\phi(T)$ không có phương sai lớn hơn $W$.
>
> **Chưa thể kết luận $\phi(T)$ là UMVUE** chỉ từ định lý này.
>
> Để kết luận UMVUE, ta thường cần thêm tính đầy đủ của $T$.

### 4.3. Tại sao phải điều kiện hóa theo thống kê đủ?

> [!exm] (Điều kiện hóa theo thống kê không đủ)
> Cho $X_1,X_2\overset{\mathrm{iid}}{\sim}N(\theta,1)$ và
>
> $$
> W=\frac{X_1+X_2}{2}.
> $$
>
> Chọn $T=X_1$.
>
> Vì $X_2$ độc lập $X_1$:
>
> $$
> \mathbb E_\theta[W\mid X_1]
> =
> \frac{X_1+\mathbb E_\theta X_2}{2}
> =
> \frac{X_1+\theta}{2}.
> $$
>
> Biểu thức này chứa $\theta$ chưa biết, nên không phải một ước lượng hợp lệ chỉ dựa trên dữ liệu.

> [!exm] (Rao–Blackwell hóa $X_1$ theo trung bình mẫu)
> Với $X_i\overset{\mathrm{iid}}{\sim}N(\theta,1)$, chọn
>
> $$
> W=X_1,\qquad T=\bar X.
> $$
>
> Do tính đối xứng của mẫu:
>
> $$
> \mathbb E[X_1\mid\bar X]
> =
> \cdots
> =
> \mathbb E[X_n\mid\bar X].
> $$
>
> Cộng $n$ đẳng thức:
>
> $$
> n\mathbb E[X_1\mid\bar X]
> =
> \mathbb E\left[\sum_iX_i\mid\bar X\right]
> =
> n\bar X.
> $$
>
> Vậy
>
> $$
> \boxed{
> \mathbb E[X_1\mid\bar X]=\bar X.
> }
> $$
>
> Phương sai được cải thiện:
>
> $$
> \operatorname{Var}(X_1)=1,\qquad
> \operatorname{Var}(\bar X)=\frac1n.
> $$

---

## 5. Định lý Lehmann–Scheffé

> [!thm] (Định lý Lehmann–Scheffé)
> Giả sử $T$ là thống kê **đủ và đầy đủ** cho $\theta$.
>
> Nếu $\phi(T)$ là một ước lượng không chệch có phương sai hữu hạn của $\tau(\theta)$, thì
>
> $$
> \boxed{
> \phi(T)\text{ là UMVUE duy nhất của }\tau(\theta).
> }
> $$

### 5.1. Chứng minh định lý

> [!prf]
> Giả sử $V(\mathbf X)$ là một ước lượng không chệch bất kỳ của $\tau(\theta)$.
>
> Vì $T$ đủ, theo Rao–Blackwell:
>
> $$
> \psi(T)=\mathbb E[V\mid T]
> $$
>
> là ước lượng không chệch và
>
> $$
> \operatorname{Var}_\theta(\psi(T))
> \leq
> \operatorname{Var}_\theta(V).
> $$
>
> Mặt khác:
>
> $$
> \mathbb E_\theta[\psi(T)]
> =
> \mathbb E_\theta[\phi(T)]
> =
> \tau(\theta).
> $$
>
> Do đó
>
> $$
> \mathbb E_\theta[\psi(T)-\phi(T)]=0
> $$
>
> với mọi $\theta$.
>
> Vì $T$ đầy đủ:
>
> $$
> \psi(T)=\phi(T)
> \quad\text{hầu chắc chắn}.
> $$
>
> Suy ra
>
> $$
> \operatorname{Var}_\theta(\phi(T))
> =
> \operatorname{Var}_\theta(\psi(T))
> \leq
> \operatorname{Var}_\theta(V).
> $$
>
> Vì $V$ là ước lượng không chệch bất kỳ, $\phi(T)$ là UMVUE.
>
> Tính duy nhất suy ra từ cùng lập luận và tính đầy đủ.

### 5.2. Hai cách xây dựng UMVUE

**Cách 1 — Xây dựng trực tiếp**

Tìm thống kê đủ–đầy đủ $T$, rồi tìm $\phi$ sao cho

$$
\boxed{
\mathbb E_\theta[\phi(T)]=\tau(\theta).
}
$$

Khi đó $\phi(T)$ là UMVUE nếu phương sai hữu hạn.

**Cách 2 — Rao–Blackwell rồi Lehmann–Scheffé**

Tìm một ước lượng không chệch ban đầu $W$:

$$
\mathbb E_\theta W=\tau(\theta).
$$

Sau đó tính

$$
\boxed{
\phi(T)=\mathbb E[W\mid T].
}
$$

Nếu $T$ đủ–đầy đủ, $\phi(T)$ là UMVUE.

> [!rem] (Cách chọn phương pháp)
> Nếu dễ tính trực tiếp $\mathbb E[\phi(T)]$, ưu tiên Cách 1.
>
> Nếu hàm cần ước lượng là một xác suất, ví dụ
>
> $$
> \tau(\theta)=P_\theta(X_1=a),
> $$
>
> thì Cách 2 thường thuận tiện hơn vì có thể chọn ngay
>
> $$
> W=\mathbf1_{\{X_1=a\}}.
> $$

---

## 6. Các bổ đề hỗ trợ xây dựng UMVUE

### 6.1. Rao–Blackwell hóa một biến chỉ báo

> [!lem] (UMVUE của xác suất)
> Giả sử $T$ đủ–đầy đủ và $A$ là một biến cố xác định từ mẫu.
>
> Nếu $\tau(\theta)=P_\theta(A)$, thì
>
> $$
> \boxed{
> \widehat\tau_{\mathrm{UMVUE}}
> =
> P(A\mid T)
> }
> $$
>
> với điều kiện phương sai hữu hạn.

> [!prf]
> Đặt $W=\mathbf1_A$. Khi đó
>
> $$
> \mathbb E_\theta W=P_\theta(A)=\tau(\theta).
> $$
>
> Rao–Blackwell hóa:
>
> $$
> \mathbb E[W\mid T]
> =
> P(A\mid T).
> $$
>
> Kết luận theo Lehmann–Scheffé.

### 6.2. Rao–Blackwell hóa một quan sát

> [!lem] (Tính đối xứng của mẫu)
> Nếu $X_1,\ldots,X_n$ hoán đổi được và
>
> $$
> T=\sum_{i=1}^nX_i,
> $$
>
> thì
>
> $$
> \boxed{
> \mathbb E[X_1\mid T]=\frac Tn.
> }
> $$

> [!prf]
> Vì $T$ bất biến dưới phép hoán vị:
>
> $$
> \mathbb E[X_1\mid T]
> =
> \cdots
> =
> \mathbb E[X_n\mid T].
> $$
>
> Cộng lại:
>
> $$
> n\mathbb E[X_1\mid T]
> =
> \mathbb E[T\mid T]=T.
> $$

### 6.3. Đặc trưng UMVUE bằng tính trực giao

> [!thm] (Đặc trưng trực giao của UMVUE)
> Một ước lượng không chệch $W$ có phương sai hữu hạn là UMVUE của $\tau(\theta)$ khi và chỉ khi
>
> $$
> \boxed{
> \operatorname{Cov}_\theta(W,U)=0
> }
> $$
>
> với mọi thống kê $U$ có phương sai hữu hạn thỏa
>
> $$
> \mathbb E_\theta U=0,\qquad\forall\theta.
> $$

> [!prf]
> **Chiều cần:** Giả sử $W$ là UMVUE. Với mọi $U$ không chệch của $0$, thống kê
>
> $$
> W_t=W+tU
> $$
>
> vẫn không chệch của $\tau(\theta)$.
>
> Vì $W$ tối ưu:
>
> $$
> \operatorname{Var}(W+tU)
> \geq
> \operatorname{Var}(W)
> $$
>
> với mọi $t\in\mathbb R$.
>
> Khai triển:
>
> $$
> \operatorname{Var}(W+tU)
> =
> \operatorname{Var}(W)
> +
> 2t\operatorname{Cov}(W,U)
> +
> t^2\operatorname{Var}(U).
> $$
>
> Để biểu thức nhỏ nhất tại $t=0$, hệ số tuyến tính phải bằng $0$:
>
> $$
> \operatorname{Cov}(W,U)=0.
> $$
>
> **Chiều đủ:** Cho $V$ là ước lượng không chệch bất kỳ của $\tau$. Đặt
>
> $$
> U=V-W.
> $$
>
> Khi đó $\mathbb EU=0$ với mọi $\theta$. Theo giả thiết:
>
> $$
> \operatorname{Cov}(W,U)=0.
> $$
>
> Suy ra
>
> $$
> \operatorname{Var}(V)
> =
> \operatorname{Var}(W+U)
> =
> \operatorname{Var}(W)+\operatorname{Var}(U)
> \geq
> \operatorname{Var}(W).
> $$
>
> Do đó $W$ là UMVUE.

### 6.4. Định lý Basu

> [!def] (Thống kê phụ trợ)
> Thống kê $A(\mathbf X)$ được gọi là **phụ trợ** (*ancillary*) nếu phân phối của $A$ không phụ thuộc tham số chưa biết.

> [!thm] (Định lý Basu)
> Nếu $T$ đủ và đầy đủ cho $\theta$, còn $A$ là thống kê phụ trợ, thì
>
> $$
> \boxed{
> T\perp\!\!\!\perp A.
> }
> $$

> [!prf]
> Với một biến cố $B$, xét
>
> $$
> q_B(T)=P_\theta(A\in B\mid T).
> $$
>
> Vì $T$ đủ, $q_B(T)$ có thể chọn không phụ thuộc tham số.
>
> Vì $A$ phụ trợ:
>
> $$
> \mathbb E_\theta[q_B(T)]
> =
> P_\theta(A\in B)
> =
> c_B
> $$
>
> với $c_B$ không phụ thuộc $\theta$.
>
> Theo tính đầy đủ của $T$:
>
> $$
> q_B(T)=c_B
> $$
>
> hầu chắc chắn. Nghĩa là
>
> $$
> P(A\in B\mid T)=P(A\in B),
> $$
>
> nên $T$ và $A$ độc lập.

> [!exm] (Độc lập giữa $\bar X$ và $S^2$ trong mẫu chuẩn)
> Cho $X_i\overset{\mathrm{iid}}{\sim}N(\mu,\sigma^2)$, trong đó $\sigma^2$ **đã biết**.
>
> Ta đã chứng minh $\bar X$ đủ–đầy đủ cho $\mu$.
>
> Viết
>
> $$
> X_i=\mu+\sigma Z_i,
> \qquad Z_i\overset{\mathrm{iid}}{\sim}N(0,1).
> $$
>
> Khi đó
>
> $$
> S^2
> =
> \frac1{n-1}\sum_i(X_i-\bar X)^2
> =
> \frac{\sigma^2}{n-1}\sum_i(Z_i-\bar Z)^2.
> $$
>
> Phân phối của $S^2$ không phụ thuộc $\mu$, nên $S^2$ phụ trợ đối với $\mu$.
>
> Theo Basu:
>
> $$
> \boxed{\bar X\perp\!\!\!\perp S^2.}
> $$
>
> Nếu cả $\mu$ và $\sigma^2$ đều chưa biết, không được sử dụng nguyên lập luận này vì $S^2$ không phụ trợ đối với cặp tham số.

---

## 7. Quy trình giải UMVUE thống nhất

> [!rem] (Quy trình 5 bước)
> **Bước 1.** Xác định chính xác $\tau(\theta)$ cần ước lượng.
>
> **Bước 2.** Tìm thống kê đủ $T$ bằng phân tích nhân tử.
>
> **Bước 3.** Chứng minh $T$ đầy đủ bằng họ hàm mũ hoặc trực tiếp từ định nghĩa.
>
> **Bước 4.** Tìm ước lượng không chệch $\phi(T)$:
> - Trực tiếp từ kỳ vọng của $T$;
> - Hoặc chọn $W$ không chệch rồi tính $\phi(T)=\mathbb E[W\mid T]$.
>
> **Bước 5.** Kiểm tra phương sai hữu hạn và kết luận theo Lehmann–Scheffé.

Nếu đề chỉ yêu cầu tìm ước lượng tốt hơn một ước lượng ban đầu, có thể dừng ở Rao–Blackwell.

Nếu đề yêu cầu tính phương sai hoặc so sánh CRLB, tiếp tục tính các đại lượng tương ứng.

---

## 8. Các dạng bài trọng tâm

### Dạng 1. Rao–Blackwell hóa ước lượng của xác suất Poisson

> [!exm] (Ví dụ Poisson trong slide)
> Cho $X_1,X_2\overset{\mathrm{iid}}{\sim}\operatorname{Poisson}(\lambda)$.
>
> Tìm UMVUE của
>
> $$
> \tau(\lambda)=e^{-\lambda}.
> $$

> [!prf]
> **Bước 1 — Tìm thống kê đủ–đầy đủ.**
>
> Đặt $T=X_1+X_2$.
>
> Hàm hợp lý:
>
> $$
> L(\lambda;x_1,x_2)
> =
> \frac{e^{-2\lambda}\lambda^{x_1+x_2}}{x_1!x_2!}.
> $$
>
> Theo phân tích nhân tử, $T$ đủ.
>
> Vì Poisson là họ hàm mũ chính quy với tham số tự nhiên $\eta=\log\lambda\in\mathbb R$, $T$ đầy đủ.
>
> **Bước 2 — Chọn ước lượng không chệch ban đầu.**
>
> Vì
>
> $$
> P_\lambda(X_1=0)=e^{-\lambda},
> $$
>
> đặt
>
> $$
> W=\mathbf1_{\{X_1=0\}}.
> $$
>
> Khi đó
>
> $$
> \mathbb E_\lambda W=e^{-\lambda}.
> $$
>
> **Bước 3 — Tính kỳ vọng có điều kiện.**
>
> Với $T=t$:
>
> $$
> P(X_1=x\mid T=t)
> =
> \frac{P(X_1=x,X_2=t-x)}{P(T=t)}.
> $$
>
> Vì $T\sim\operatorname{Poisson}(2\lambda)$:
>
> $$
> P(X_1=x\mid T=t)
> =
> \frac{
> e^{-2\lambda}\lambda^t/[x!(t-x)!]
> }{
> e^{-2\lambda}(2\lambda)^t/t!
> }
> =
> \binom tx\left(\frac12\right)^t.
> $$
>
> Do đó
>
> $$
> X_1\mid T=t\sim\operatorname{Binomial}(t,1/2).
> $$
>
> Suy ra
>
> $$
> \phi(T)
> =
> \mathbb E[W\mid T]
> =
> P(X_1=0\mid T)
> =
> \left(\frac12\right)^T.
> $$
>
> **Bước 4 — Kết luận.**
>
> Theo Rao–Blackwell và Lehmann–Scheffé:
>
> $$
> \boxed{
> \widehat{e^{-\lambda}}_{\mathrm{UMVUE}}
> =
> 2^{-(X_1+X_2)}.
> }
> $$

**Mở rộng với $n\geq2$:**

Nếu $T=\sum_iX_i$, thì

$$
X_1\mid T=t
\sim\operatorname{Binomial}(t,1/n).
$$

Do đó

$$
\boxed{
\widehat{e^{-\lambda}}_{\mathrm{UMVUE}}
=
\left(1-\frac1n\right)^T.
}
$$

---

### Dạng 2. UMVUE của xác suất trong phân phối nhị thức — Bài 3.16

> [!exm] (Bài 3.16)
> Cho
>
> $$
> X_1,\ldots,X_n
> \overset{\mathrm{iid}}{\sim}
> \operatorname{Binomial}(k,p),
> $$
>
> trong đó $k$ đã biết và $0<p<1$.
>
> Tìm UMVUE của
>
> $$
> \tau(p)=P_p(X=1)=kp(1-p)^{k-1}.
> $$

> [!prf]
> **Bước 1 — Thống kê đủ–đầy đủ.**
>
> Đặt
>
> $$
> T=\sum_{i=1}^nX_i.
> $$
>
> Hàm hợp lý:
>
> $$
> L(p;\mathbf x)
> =
> \left[\prod_i\binom{k}{x_i}\right]
> p^T(1-p)^{nk-T}.
> $$
>
> Theo Fisher–Neyman, $T$ đủ.
>
> Tham số tự nhiên của họ nhị thức:
>
> $$
> \eta=\log\frac p{1-p}\in\mathbb R.
> $$
>
> Do đó $T$ đầy đủ.
>
> **Bước 2 — Ước lượng không chệch ban đầu.**
>
> Chọn
>
> $$
> W=\mathbf1_{\{X_1=1\}}.
> $$
>
> Khi đó
>
> $$
> \mathbb E_p W=P_p(X_1=1)=\tau(p).
> $$
>
> **Bước 3 — Rao–Blackwell hóa.**
>
> Vì $T$ là tổng số lần thành công trong $nk$ phép thử Bernoulli, còn $X_1$ là số thành công trong nhóm $k$ phép thử đầu tiên, nên
>
> $$
> P(X_1=1\mid T=t)
> =
> \frac{
> \binom{k}{1}\binom{(n-1)k}{t-1}
> }{
> \binom{nk}{t}
> }.
> $$
>
> Vì vậy
>
> $$
> \phi(T)
> =
> \mathbb E[W\mid T]
> =
> \frac{
> k\binom{(n-1)k}{T-1}
> }{
> \binom{nk}{T}
> }.
> $$
>
> Quy ước $\binom ab=0$ nếu $b<0$ hoặc $b>a$.
>
> **Bước 4 — Kết luận.**
>
> Vì $T$ đủ–đầy đủ, theo Lehmann–Scheffé:
>
> $$
> \boxed{
> \widehat{\tau}_{\mathrm{UMVUE}}
> =
> \frac{
> k\binom{(n-1)k}{T-1}
> }{
> \binom{nk}{T}
> },
> \qquad T=\sum_iX_i.
> }
> $$

> [!rem] (Nhận diện dạng)
> Khi đề yêu cầu UMVUE của $P(X=a)$, ưu tiên:
>
> $$
> W=\mathbf1_{\{X_1=a\}}
> \longrightarrow
> \mathbb E[W\mid T]
> =
> P(X_1=a\mid T).
> $$
>
> Phần tính toán chính là xác định phân phối có điều kiện.

---

### Dạng 3. UMVUE trực tiếp trong họ Gamma — Bài 3.17

> [!exm] (Bài 3.17)
> Cho mẫu i.i.d. có mật độ
>
> $$
> f(x\mid\theta)
> =
> \frac{\theta^3}{2}x^2e^{-\theta x},
> \qquad x>0,\ \theta>0.
> $$
>
> Tìm UMVUE của $\mu(\theta)=\mathbb E_\theta X$ và liên hệ CRLB.

> [!prf]
> **Bước 1 — Nhận diện phân phối.**
>
> Đây là phân phối
>
> $$
> X\sim\operatorname{Gamma}(3,\text{rate }\theta).
> $$
>
> Do đó
>
> $$
> \mu(\theta)=\frac3\theta,
> \qquad
> \operatorname{Var}_\theta(X)=\frac3{\theta^2}.
> $$
>
> **Bước 2 — Tìm thống kê đủ–đầy đủ.**
>
> Hàm hợp lý:
>
> $$
> L(\theta;\mathbf x)
> =
> \frac{\theta^{3n}}{2^n}
> \left(\prod_i x_i^2\right)
> e^{-\theta\sum_i x_i}.
> $$
>
> Đặt $T=\sum_iX_i$.
>
> Theo phân tích nhân tử, $T$ đủ.
>
> Tham số tự nhiên $\eta=-\theta<0$ có miền mở $(-\infty,0)$, nên $T$ đầy đủ.
>
> **Bước 3 — Xây dựng ước lượng không chệch.**
>
> Vì
>
> $$
> \mathbb E_\theta\bar X
> =
> \frac1n\sum_i\mathbb E_\theta X_i
> =
> \frac3\theta,
> $$
>
> nên $\bar X=T/n$ là ước lượng không chệch của $\mu(\theta)$.
>
> **Bước 4 — Kết luận UMVUE.**
>
> Theo Lehmann–Scheffé:
>
> $$
> \boxed{
> \bar X\text{ là UMVUE của }\mu(\theta)=3/\theta.
> }
> $$
>
> **Bước 5 — Kiểm tra CRLB theo yêu cầu đề.**
>
> $$
> \ell(\theta)
> =
> 3n\log\theta-\theta T+C.
> $$
>
> Suy ra
>
> $$
> S_\theta=\frac{3n}{\theta}-T,
> \qquad
> I_n(\theta)=\frac{3n}{\theta^2}.
> $$
>
> Vì
>
> $$
> \mu'(\theta)=-\frac3{\theta^2},
> $$
>
> nên
>
> $$
> \operatorname{CRLB}(\mu)
> =
> \frac{[\mu'(\theta)]^2}{I_n(\theta)}
> =
> \frac3{n\theta^2}.
> $$
>
> Mặt khác:
>
> $$
> \operatorname{Var}_\theta(\bar X)
> =
> \frac1n\operatorname{Var}_\theta(X)
> =
> \frac3{n\theta^2}.
> $$
>
> Vậy
>
> $$
> \boxed{
> \operatorname{Var}_\theta(\bar X)
> =
> \operatorname{CRLB}(\mu).
> }
> $$
>
> Ước lượng $\bar X$ vừa là UMVUE vừa đạt CRLB.

---

### Dạng 4. UMVUE của hàm phi tuyến nhưng không đạt CRLB — Bài 3.19

> [!exm] (Bài 3.19)
> Cho
>
> $$
> X_1,\ldots,X_n
> \overset{\mathrm{iid}}{\sim}N(\theta,1).
> $$
>
> Chứng minh
>
> $$
> U=\bar X^2-\frac1n
> $$
>
> là UMVUE của $\theta^2$. Tính phương sai và so sánh CRLB.

> [!prf]
> **Bước 1 — Thống kê đủ–đầy đủ.**
>
> Hàm hợp lý:
>
> $$
> L(\theta;\mathbf x)
> =
> h(\mathbf x)
> \exp\left\{
> \theta\sum_i x_i-\frac{n\theta^2}{2}
> \right\}.
> $$
>
> Vì $\eta=\theta\in\mathbb R$, thống kê
>
> $$
> T=\sum_iX_i
> $$
>
> đủ–đầy đủ. Do đó $\bar X$ cũng đủ–đầy đủ.
>
> **Bước 2 — Chứng minh không chệch.**
>
> Ta có
>
> $$
> \bar X\sim N\left(\theta,\frac1n\right).
> $$
>
> Sử dụng
>
> $$
> \mathbb E[\bar X^2]
> =
> \operatorname{Var}(\bar X)+(\mathbb E\bar X)^2,
> $$
>
> suy ra
>
> $$
> \mathbb E_\theta[\bar X^2]
> =
> \theta^2+\frac1n.
> $$
>
> Vì vậy
>
> $$
> \mathbb E_\theta\left[\bar X^2-\frac1n\right]
> =
> \theta^2.
> $$
>
> **Bước 3 — Kết luận UMVUE.**
>
> Vì $U$ là hàm của thống kê đủ–đầy đủ $\bar X$ và không chệch, theo Lehmann–Scheffé:
>
> $$
> \boxed{
> U=\bar X^2-\frac1n
> \text{ là UMVUE của }\theta^2.
> }
> $$
>
> **Bước 4 — Tính phương sai.**
>
> Đặt
>
> $$
> Z=\sqrt n(\bar X-\theta)\sim N(0,1).
> $$
>
> Khi đó
>
> $$
> \bar X=\theta+\frac Z{\sqrt n}.
> $$
>
> Khai triển:
>
> $$
> U-\theta^2
> =
> \frac{2\theta Z}{\sqrt n}
> +
> \frac{Z^2-1}{n}.
> $$
>
> Vì $Z\sim N(0,1)$:
>
> $$
> \mathbb EZ=0,\quad
> \mathbb EZ^2=1,\quad
> \mathbb EZ^3=0,\quad
> \mathbb EZ^4=3.
> $$
>
> Hai số hạng không tương quan vì
>
> $$
> \operatorname{Cov}(Z,Z^2-1)
> =
> \mathbb EZ^3-\mathbb EZ=0.
> $$
>
> Do đó
>
> $$
> \operatorname{Var}_\theta(U)
> =
> \frac{4\theta^2}{n}
> +
> \frac1{n^2}\operatorname{Var}(Z^2).
> $$
>
> Mà
>
> $$
> \operatorname{Var}(Z^2)
> =
> \mathbb EZ^4-(\mathbb EZ^2)^2
> =
> 3-1=2.
> $$
>
> Vậy
>
> $$
> \boxed{
> \operatorname{Var}_\theta(U)
> =
> \frac{4\theta^2}{n}
> +
> \frac2{n^2}.
> }
> $$
>
> **Bước 5 — So sánh CRLB.**
>
> Với $N(\theta,1)$:
>
> $$
> I_n(\theta)=n.
> $$
>
> Đặt $\tau(\theta)=\theta^2$, khi đó
>
> $$
> \tau'(\theta)=2\theta.
> $$
>
> Suy ra
>
> $$
> \operatorname{CRLB}(\theta^2)
> =
> \frac{4\theta^2}{n}.
> $$
>
> Do đó
>
> $$
> \operatorname{Var}_\theta(U)
> -
> \operatorname{CRLB}(\theta^2)
> =
> \frac2{n^2}>0.
> $$
>
> **Kết luận:**
>
> $$
> \boxed{
> U\text{ là UMVUE nhưng không đạt CRLB.}
> }
> $$

> [!rem] (Ý nghĩa của bài toán)
> Bài này chứng minh trực tiếp rằng **đạt CRLB chỉ là điều kiện đủ, không phải điều kiện cần để là UMVUE**.
>
> Lehmann–Scheffé vẫn xác định được UMVUE ngay cả khi không có ước lượng không chệch nào đạt CRLB.

---

### Dạng 5. UMVUE của hàm $g(\theta)$ trong phân phối đều — Bài 3.15

> [!exm] (Bài 3.15)
> Cho
>
> $$
> X_1,\ldots,X_n
> \overset{\mathrm{iid}}{\sim}U(0,\theta),
> \qquad\theta>0.
> $$
>
> Tìm UMVUE của hàm $g(\theta)$ khả vi, trong những trường hợp các điều kiện tồn tại thích hợp được thỏa mãn.

> [!prf]
> **Bước 1 — Tìm thống kê đủ.**
>
> Hàm hợp lý:
>
> $$
> L(\theta;\mathbf x)
> =
> \theta^{-n}
> \mathbf1_{\{0<x_{(1)},\,x_{(n)}<\theta\}}.
> $$
>
> Đặt
>
> $$
> M=X_{(n)}=\max(X_1,\ldots,X_n).
> $$
>
> Theo Fisher–Neyman, $M$ đủ cho $\theta$.
>
> **Bước 2 — Chứng minh $M$ đầy đủ.**
>
> Với $0<t<\theta$:
>
> $$
> F_M(t)
> =
> P(X_1\leq t,\ldots,X_n\leq t)
> =
> \left(\frac t\theta\right)^n.
> $$
>
> Lấy đạo hàm:
>
> $$
> f_M(t\mid\theta)
> =
> \frac{nt^{n-1}}{\theta^n},
> \qquad0<t<\theta.
> $$
>
> Giả sử một hàm $u$ thỏa
>
> $$
> \mathbb E_\theta[u(M)]=0
> \qquad\forall\theta>0.
> $$
>
> Khi đó
>
> $$
> \int_0^\theta u(t)nt^{n-1}\,dt=0
> \qquad\forall\theta>0.
> $$
>
> Đạo hàm theo $\theta$ hầu khắp nơi:
>
> $$
> n\theta^{n-1}u(\theta)=0.
> $$
>
> Suy ra $u(\theta)=0$ hầu khắp nơi trên $(0,\infty)$.
>
> Do đó $M$ đầy đủ.
>
> **Bước 3 — Xây dựng ước lượng không chệch.**
>
> Ta tìm $\phi$ sao cho
>
> $$
> \mathbb E_\theta[\phi(M)]=g(\theta).
> $$
>
> Thay mật độ của $M$:
>
> $$
> \frac n{\theta^n}
> \int_0^\theta\phi(t)t^{n-1}\,dt
> =
> g(\theta).
> $$
>
> Suy ra
>
> $$
> \int_0^\theta\phi(t)t^{n-1}\,dt
> =
> \frac{\theta^ng(\theta)}n.
> $$
>
> Lấy đạo hàm theo $\theta$:
>
> $$
> \phi(\theta)\theta^{n-1}
> =
> \theta^{n-1}g(\theta)
> +
> \frac{\theta^n}{n}g'(\theta).
> $$
>
> Chia cho $\theta^{n-1}$:
>
> $$
> \phi(\theta)
> =
> g(\theta)+\frac\theta n g'(\theta).
> $$
>
> Do đó ứng viên:
>
> $$
> \boxed{
> \phi(M)=g(M)+\frac Mn g'(M).
> }
> $$
>
> **Bước 4 — Kiểm tra không chệch.**
>
> Ta có
>
> $$
> \mathbb E_\theta[\phi(M)]
> =
> \frac1{\theta^n}
> \int_0^\theta
> \left[ng(t)t^{n-1}+t^ng'(t)\right]dt.
> $$
>
> Nhận thấy
>
> $$
> ng(t)t^{n-1}+t^ng'(t)
> =
> \frac d{dt}[t^ng(t)].
> $$
>
> Vì vậy
>
> $$
> \mathbb E_\theta[\phi(M)]
> =
> \frac1{\theta^n}
> \left[
> \theta^ng(\theta)
> -
> \lim_{t\downarrow0}t^ng(t)
> \right].
> $$
>
> Do đó, nếu
>
> $$
> \boxed{
> \lim_{t\downarrow0}t^ng(t)=0
> }
> $$
>
> và các điều kiện khả tích thích hợp thỏa mãn, thì
>
> $$
> \mathbb E_\theta[\phi(M)]=g(\theta).
> $$
>
> **Bước 5 — Kết luận.**
>
> Vì $M$ đủ–đầy đủ, nếu $\phi(M)$ có phương sai hữu hạn, theo Lehmann–Scheffé:
>
> $$
> \boxed{
> \widehat{g(\theta)}_{\mathrm{UMVUE}}
> =
> g(M)+\frac Mn g'(M).
> }
> $$

**Các trường hợp đặc biệt**

| Hàm cần ước lượng | UMVUE |
|---|---|
| $g(\theta)=\theta$ | $\frac{n+1}{n}M$ |
| $g(\theta)=\theta^2$ | $\frac{n+2}{n}M^2$ |
| $g(\theta)=\theta^r$ | $\frac{n+r}{n}M^r$, với điều kiện tồn tại phù hợp |
| $g(\theta)=1/\theta$ | $\frac{n-1}{nM}$, khi $n>2$ để phương sai hữu hạn |

> [!rem] (Điều kiện tồn tại)
> Công thức không thể áp dụng cho mọi hàm khả vi mà không kiểm tra thêm.
>
> Ví dụ $g(\theta)=1/\theta$: với $n=2$, ứng viên có kỳ vọng hữu hạn nhưng phương sai vô hạn. Vì vậy cần phân biệt **ước lượng không chệch** với **UMVUE trong lớp có phương sai hữu hạn**.
>
> Với $g(\theta)=\theta^r$, cần $r>-n$ cho điều kiện biên, và $2r>-n$ để ứng viên có mô-men bậc hai hữu hạn trong trường hợp không suy biến.

---

### Dạng 6. UMVUE qua biến đổi Gamma — Bài 3.14

> [!exm] (Bài 3.14)
> Cho mật độ
>
> $$
> f(x\mid\beta)
> =
> \frac1{(k-1)!\,\beta^k x^{k+1}}
> \exp\left(-\frac1{\beta x}\right),
> \qquad x>0,
> $$
>
> với $k\in\mathbb N$ đã biết, $\beta>0$.
>
> Tìm MLE của $\beta$ và chứng minh đó là UMVUE.

> [!prf]
> **Bước 1 — Đổi biến để nhận diện phân phối.**
>
> Đặt
>
> $$
> Y_i=\frac1{X_i}.
> $$
>
> Vì $x=1/y$ và $|dx/dy|=1/y^2$:
>
> $$
> f_Y(y\mid\beta)
> =
> f_X(1/y\mid\beta)\frac1{y^2}.
> $$
>
> Suy ra
>
> $$
> f_Y(y\mid\beta)
> =
> \frac{y^{k-1}}{(k-1)!\beta^k}e^{-y/\beta},
> \qquad y>0.
> $$
>
> Do đó
>
> $$
> Y_i\sim\operatorname{Gamma}(k,\text{scale }\beta).
> $$
>
> Vì vậy
>
> $$
> \mathbb EY_i=k\beta,
> \qquad
> \operatorname{Var}(Y_i)=k\beta^2.
> $$
>
> **Bước 2 — Tìm MLE.**
>
> Hàm log-hợp lý theo $\beta$:
>
> $$
> \ell(\beta)
> =
> -nk\log\beta
> -
> \frac1\beta\sum_i\frac1{X_i}
> +
> C.
> $$
>
> Đạo hàm:
>
> $$
> \ell'(\beta)
> =
> -\frac{nk}{\beta}
> +
> \frac1{\beta^2}\sum_i\frac1{X_i}.
> $$
>
> Cho $\ell'(\beta)=0$:
>
> $$
> \boxed{
> \widehat\beta
> =
> \frac1{nk}\sum_i\frac1{X_i}.
> }
> $$
>
> **Bước 3 — Chứng minh không chệch.**
>
> $$
> \mathbb E_\beta[\widehat\beta]
> =
> \frac1{nk}\sum_i\mathbb E_\beta Y_i
> =
> \frac{nk\beta}{nk}
> =
> \beta.
> $$
>
> **Bước 4 — Phương sai và hội tụ $L^2$.**
>
> $$
> \operatorname{Var}_\beta(\widehat\beta)
> =
> \frac1{n^2k^2}
> \sum_i\operatorname{Var}(Y_i)
> =
> \frac{\beta^2}{nk}.
> $$
>
> Do không chệch:
>
> $$
> \mathbb E_\beta[(\widehat\beta-\beta)^2]
> =
> \frac{\beta^2}{nk}
> \longrightarrow0.
> $$
>
> Vậy $\widehat\beta\to\beta$ trong $L^2$.
>
> **Bước 5 — Chứng minh UMVUE.**
>
> Đặt
>
> $$
> T=\sum_iY_i=\sum_i\frac1{X_i}.
> $$
>
> Từ mật độ Gamma:
>
> $$
> L(\beta;\mathbf y)
> =
> h(\mathbf y)
> \exp\left\{
> -\frac1\beta T-nk\log\beta
> \right\}.
> $$
>
> Tham số tự nhiên
>
> $$
> \eta=-\frac1\beta\in(-\infty,0)
> $$
>
> có miền mở. Do đó $T$ đủ–đầy đủ.
>
> Vì
>
> $$
> \widehat\beta=\frac{T}{nk}
> $$
>
> không chệch của $\beta$, theo Lehmann–Scheffé:
>
> $$
> \boxed{
> \widehat\beta_{\mathrm{UMVUE}}
> =
> \frac1{nk}\sum_i\frac1{X_i}.
> }
> $$

---

### Dạng 7. UMVUE trong phân phối chuẩn hai tham số

> [!exm] (Ví dụ chuẩn hai tham số trong slide)
> Cho
>
> $$
> X_1,\ldots,X_n
> \overset{\mathrm{iid}}{\sim}N(\mu,\sigma^2),
> \qquad n\geq2,
> $$
>
> với cả $\mu$ và $\sigma^2$ chưa biết.
>
> Tìm UMVUE của $\mu$, $\sigma^2$, $\mu^2$.

> [!prf]
> **Bước 1 — Thống kê đủ–đầy đủ.**
>
> Hàm hợp lý:
>
> $$
> L(\mu,\sigma^2;\mathbf x)
> =
> (2\pi\sigma^2)^{-n/2}
> \exp\left[
> -\frac1{2\sigma^2}
> \sum_i(x_i-\mu)^2
> \right].
> $$
>
> Khai triển:
>
> $$
> L
> =
> h(\mathbf x)
> \exp\left\{
> \frac\mu{\sigma^2}\sum_i x_i
> -
> \frac1{2\sigma^2}\sum_i x_i^2
> -
> nA(\mu,\sigma^2)
> \right\}.
> $$
>
> Vector tham số tự nhiên:
>
> $$
> \eta_1=\frac\mu{\sigma^2},
> \qquad
> \eta_2=-\frac1{2\sigma^2}.
> $$
>
> Miền tự nhiên:
>
> $$
> \{(\eta_1,\eta_2):\eta_1\in\mathbb R,\eta_2<0\}
> $$
>
> là tập mở của $\mathbb R^2$.
>
> Vì vậy
>
> $$
> T=
> \left(\sum_iX_i,\sum_iX_i^2\right)
> $$
>
> đủ–đầy đủ.
>
> **Bước 2 — Xây dựng các ước lượng không chệch.**
>
> Ta có
>
> $$
> \mathbb E\bar X=\mu.
> $$
>
> Với
>
> $$
> S^2=\frac1{n-1}\sum_i(X_i-\bar X)^2,
> $$
>
> ta có
>
> $$
> \mathbb ES^2=\sigma^2.
> $$
>
> Ngoài ra:
>
> $$
> \mathbb E\bar X^2
> =
> \mu^2+\frac{\sigma^2}{n}.
> $$
>
> Suy ra
>
> $$
> \mathbb E\left[\bar X^2-\frac{S^2}{n}\right]
> =
> \mu^2.
> $$
>
> **Bước 3 — Kết luận.**
>
> Vì $\bar X$, $S^2$ và $\bar X^2-S^2/n$ đều là hàm của thống kê đủ–đầy đủ $T$, theo Lehmann–Scheffé:
>
> $$
> \boxed{
> \widehat\mu_{\mathrm{UMVUE}}=\bar X
> }
> $$
>
> $$
> \boxed{
> \widehat{\sigma^2}_{\mathrm{UMVUE}}=S^2
> }
> $$
>
> $$
> \boxed{
> \widehat{\mu^2}_{\mathrm{UMVUE}}
> =
> \bar X^2-\frac{S^2}{n}.
> }
> $$

> [!rem] (So sánh với bài 3.19)
> Nếu $\sigma^2=1$ đã biết:
>
> $$
> \widehat{\mu^2}_{\mathrm{UMVUE}}
> =
> \bar X^2-\frac1n.
> $$
>
> Nếu $\sigma^2$ chưa biết:
>
> $$
> \widehat{\mu^2}_{\mathrm{UMVUE}}
> =
> \bar X^2-\frac{S^2}{n}.
> $$
>
> Không được dùng lẫn hai kết quả vì hai mô hình có không gian tham số khác nhau.

---

### Dạng 8. Hiệu chỉnh MLE chệch rồi chứng minh UMVUE — Bài 3.13

> [!exm] (Mở rộng từ Bài 3.13)
> Cho
>
> $$
> f(x\mid\theta)
> =
> \frac1{2\sqrt\theta}
> \exp\left(-\frac{|x|}{\sqrt\theta}\right),
> \qquad x\in\mathbb R,\ \theta>0.
> $$
>
> Tìm một UMVUE của $\theta$.

> [!prf]
> **Bước 1 — Đổi biến.**
>
> Đặt $Y_i=|X_i|$.
>
> Khi đó
>
> $$
> Y_i\sim\operatorname{Exp}(\text{scale }\sqrt\theta).
> $$
>
> Do đó
>
> $$
> \mathbb EY_i=\sqrt\theta,
> \qquad
> \operatorname{Var}(Y_i)=\theta.
> $$
>
> **Bước 2 — Thống kê đủ–đầy đủ.**
>
> Đặt
>
> $$
> T=\sum_i|X_i|.
> $$
>
> Hàm hợp lý phụ thuộc tham số thông qua $T$:
>
> $$
> L(\theta;\mathbf x)
> =
> (2\sqrt\theta)^{-n}
> \exp\left(-\frac T{\sqrt\theta}\right).
> $$
>
> Tham số tự nhiên
>
> $$
> \eta=-\frac1{\sqrt\theta}<0
> $$
>
> có miền mở. Vì vậy $T$ đủ–đầy đủ.
>
> **Bước 3 — Xây dựng ước lượng không chệch.**
>
> Vì
>
> $$
> T\sim\operatorname{Gamma}(n,\text{scale }\sqrt\theta),
> $$
>
> ta có
>
> $$
> \mathbb ET=n\sqrt\theta,
> \qquad
> \operatorname{Var}(T)=n\theta.
> $$
>
> Do đó
>
> $$
> \mathbb ET^2
> =
> n\theta+n^2\theta
> =
> n(n+1)\theta.
> $$
>
> Suy ra
>
> $$
> \mathbb E\left[\frac{T^2}{n(n+1)}\right]
> =
> \theta.
> $$
>
> **Bước 4 — Kết luận.**
>
> Vì $T$ đủ–đầy đủ:
>
> $$
> \boxed{
> \widehat\theta_{\mathrm{UMVUE}}
> =
> \frac{\left(\sum_i|X_i|\right)^2}{n(n+1)}.
> }
> $$
>
> MLE của $\theta$ là
>
> $$
> \widehat\theta_{\mathrm{MLE}}
> =
> \left(\frac Tn\right)^2.
> $$
>
> Do đó
>
> $$
> \boxed{
> \widehat\theta_{\mathrm{UMVUE}}
> =
> \frac n{n+1}\widehat\theta_{\mathrm{MLE}}.
> }
> $$

> [!rem] (Bản chất của dạng bài)
> MLE không nhất thiết không chệch.
>
> Nếu có thể hiệu chỉnh MLE thành một hàm không chệch của thống kê đủ–đầy đủ, thì ước lượng sau hiệu chỉnh là UMVUE.
>
> Đây là phần mở rộng từ các yêu cầu MLE, không chệch và tính đủ trong Bài 3.13.

---

## 9. Dạng so sánh phương sai và giới hạn kết luận UMVUE

### 9.1. Ước lượng tuyến tính của trung bình

> [!exm] (Tối ưu trong lớp ước lượng tuyến tính)
> Cho $X_i$ độc lập cùng phân phối, với
>
> $$
> \mathbb EX_i=\mu,\qquad
> \operatorname{Var}(X_i)=\sigma^2.
> $$
>
> Xét
>
> $$
> W=\sum_{i=1}^na_iX_i,
> \qquad\sum_i a_i=1.
> $$
>
> Tìm hệ số làm phương sai nhỏ nhất trong lớp này.

> [!prf]
> Vì $\sum_i a_i=1$:
>
> $$
> \mathbb EW
> =
> \mu\sum_i a_i=\mu.
> $$
>
> Do độc lập:
>
> $$
> \operatorname{Var}(W)
> =
> \sigma^2\sum_i a_i^2.
> $$
>
> Theo Cauchy–Schwarz:
>
> $$
> \left(\sum_i a_i\right)^2
> \leq
> n\sum_i a_i^2.
> $$
>
> Suy ra
>
> $$
> \sum_i a_i^2\geq\frac1n.
> $$
>
> Dấu bằng khi
>
> $$
> a_1=\cdots=a_n=\frac1n.
> $$
>
> Do đó
>
> $$
> \boxed{
> W_{\min}=\bar X.
> }
> $$

> [!rem] (Không nhầm với UMVUE)
> Lập luận trên chỉ chứng minh $\bar X$ tối ưu **trong lớp tổ hợp tuyến tính không chệch**.
>
> Muốn kết luận UMVUE trong toàn bộ lớp ước lượng không chệch, cần một định lý mạnh hơn hoặc chứng minh riêng.

### 9.2. So sánh ước lượng trong hồi quy

Xét mô hình

$$
Y_i=\beta x_i+\varepsilon_i,
\qquad
\varepsilon_i\overset{\mathrm{iid}}{\sim}N(0,\sigma^2).
$$

Giả sử các mẫu số dưới đây khác $0$.

Ba ước lượng không chệch của $\beta$:

$$
\widehat\beta_{\mathrm{OLS}}
=
\frac{\sum_i x_iY_i}{\sum_i x_i^2},
$$

$$
W_1=\frac{\sum_iY_i}{\sum_i x_i},
$$

$$
W_2=\frac1n\sum_i\frac{Y_i}{x_i}.
$$

Phương sai:

$$
\operatorname{Var}(\widehat\beta_{\mathrm{OLS}})
=
\frac{\sigma^2}{\sum_i x_i^2},
$$

$$
\operatorname{Var}(W_1)
=
\frac{n\sigma^2}{(\sum_i x_i)^2},
$$

$$
\operatorname{Var}(W_2)
=
\frac{\sigma^2}{n^2}\sum_i\frac1{x_i^2}.
$$

Theo Cauchy–Schwarz:

$$
(\sum_i x_i)^2
\leq
n\sum_i x_i^2
$$

và

$$
\left(\sum_i x_i^2\right)
\left(\sum_i\frac1{x_i^2}\right)
\geq n^2.
$$

Suy ra

$$
\boxed{
\operatorname{Var}(\widehat\beta_{\mathrm{OLS}})
\leq
\operatorname{Var}(W_1),
}
$$

$$
\boxed{
\operatorname{Var}(\widehat\beta_{\mathrm{OLS}})
\leq
\operatorname{Var}(W_2).
}
$$

**Mở rộng UMVUE:** Với mô hình chuẩn này, nếu $\sigma^2$ đã biết, $T=\sum_i x_iY_i$ là thống kê đủ–đầy đủ cho $\beta$, vì tham số tự nhiên của họ một tham số có miền mở và $\sum_i x_i^2>0$. Do $\widehat\beta_{\mathrm{OLS}}=T/\sum_i x_i^2$ không chệch, nó là UMVUE theo Lehmann–Scheffé.

Nếu $\sigma^2$ chưa biết, có thể xét họ chuẩn hai tham số với thống kê tự nhiên

$$
\left(\sum_i x_iY_i,\sum_iY_i^2\right).
$$

Miền tham số tự nhiên là tập mở hai chiều, nên thống kê này đủ–đầy đủ khi mô hình nhận dạng được. $\widehat\beta_{\mathrm{OLS}}$ vẫn là UMVUE.

---

## 10. Liên hệ với các bài CRLB

### 10.1. Khi nào không cần dùng CRLB?

Nếu đã chứng minh được:

1. $T$ đủ–đầy đủ;
2. $\phi(T)$ không chệch;
3. $\phi(T)$ có phương sai hữu hạn;

thì có thể kết luận UMVUE ngay.

Không cần tính lượng tin Fisher hoặc CRLB.

### 10.2. Khi nào CRLB vẫn cần thiết?

Nếu đề yêu cầu:

- Tính chặn dưới phương sai;
- Kiểm tra một ước lượng có đạt CRLB hay không;
- Tìm toàn bộ hàm $g(\theta)$ có ước lượng không chệch đạt CRLB;

thì phải sử dụng lý thuyết CRLB.

> [!rem] (Liên hệ Bài 3.18)
> Với
>
> $$
> f(x\mid\theta)=\theta x^{\theta-1},
> \qquad0<x<1,
> $$
>
> thống kê
>
> $$
> T=\sum_i\log X_i
> $$
>
> đủ–đầy đủ vì thuộc họ hàm mũ chính quy.
>
> Do đó mọi hàm không chệch của $T$ có phương sai hữu hạn đều là UMVUE của kỳ vọng tương ứng.
>
> Tuy nhiên, bài toán **tìm tất cả $g(\theta)$ có ước lượng đạt CRLB** là yêu cầu mạnh hơn và phải sử dụng điều kiện dấu bằng của CRLB.

---

## 11. Tổng hợp phương pháp theo dạng bài

| Dạng bài | Phương pháp ưu tiên | Kết quả trọng tâm |
|---|---|---|
| Tìm ước lượng tốt hơn ước lượng ban đầu | Rao–Blackwell | $\mathbb E[W\mid T]$ |
| UMVUE của xác suất $P(X=a)$ | Chỉ báo + Rao–Blackwell + Lehmann–Scheffé | $P(X_1=a\mid T)$ |
| UMVUE của trung bình trong họ hàm mũ | Tìm trực tiếp hàm của thống kê đủ–đầy đủ | Thường là $\bar X$ hoặc hàm tuyến tính của $T$ |
| UMVUE của hàm phi tuyến | Tính mô-men và hiệu chỉnh chệch | Ví dụ $\bar X^2-1/n$ |
| UMVUE trong mẫu đều | Cực đại đủ–đầy đủ + phương trình tích phân | $g(M)+Mg'(M)/n$ |
| MLE chệch nhưng có thể hiệu chỉnh | Tính kỳ vọng MLE, hiệu chỉnh rồi áp dụng Lehmann–Scheffé | Ví dụ Gamma biến đổi |
| So sánh phương sai | Tính phương sai + Cauchy–Schwarz | Không tự động suy ra UMVUE |
| UMVUE nhưng không đạt CRLB | Lehmann–Scheffé và tính phương sai | Bài 3.19 |
| Chứng minh độc lập của thống kê | Basu | Đủ–đầy đủ + phụ trợ |
| Không tìm được thống kê đầy đủ | Đặc trưng trực giao hoặc phương pháp khác | Không được áp dụng Lehmann–Scheffé máy móc |

---

## 12. Checklist chứng minh

> [!rem] (Checklist UMVUE)
> 1. Hàm tham số cần ước lượng $\tau(\theta)$ là gì?
> 2. Hàm hợp lý có được viết đầy đủ, kể cả miền giá, không?
> 3. Thống kê $T$ đã được chứng minh đủ chưa?
> 4. Tính đầy đủ đã được chứng minh hay chỉ mới giả định?
> 5. Nếu dùng họ hàm mũ, miền tham số tự nhiên có chứa tập mở thích hợp không?
> 6. Ước lượng cuối cùng có chứa tham số chưa biết không?
> 7. Tính không chệch có đúng với mọi $\theta$ không?
> 8. Phương sai có hữu hạn không?
> 9. Nếu chỉ Rao–Blackwell, có đủ căn cứ kết luận UMVUE không?
> 10. Nếu đề yêu cầu CRLB, đã kiểm tra riêng điều kiện đạt chặn chưa?

> [!rem] (Kết luận)
> **Rao–Blackwell** giúp cải thiện ước lượng bằng kỳ vọng có điều kiện theo thống kê đủ.
>
> **Tính đầy đủ** bảo đảm tính duy nhất của hàm không chệch dựa trên thống kê đó.
>
> **Lehmann–Scheffé** kết hợp hai ý tưởng để xác định UMVUE duy nhất.
>
> Quy trình trung tâm:
>
> $$
> \boxed{
> \text{Thống kê đủ–đầy đủ }T
> \longrightarrow
> \text{Ước lượng không chệch }\phi(T)
> \longrightarrow
> \text{UMVUE}.
> }
> $$

