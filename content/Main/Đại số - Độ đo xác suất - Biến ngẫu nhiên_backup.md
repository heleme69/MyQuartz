
# Đại số - Độ đo xác suất

> [!def] ($\sigma$-đại số)
> Cho không gian $\Omega$ và ký hiệu $2^{\Omega}$ là tập tất cả các tập con của $\Omega$. Gọi $\mathcal{A}$ là một họ các tập con của $\Omega$. $\mathcal{A}$ được gọi là một $\sigma$-đại số trên $\Omega$ nếu:
> 1. $\Omega \in \mathcal{A}$.
> 2. $A \in \mathcal{A} \implies A^{c} = \Omega \setminus A \in \mathcal{A}$.
> 3. $A_{n} \in \mathcal{A}$ với $n = 1, 2, \dots \implies \bigcup_{n=1}^{\infty} A_{n} \in \mathcal{A}$.
>    
> Hệ quả:
> 1. $\emptyset \in \mathcal{A}$.
> 2. $\bigcap_{n=1}^{\infty} A_{n} \in \mathcal{A}$.

> [!def] (Tính đóng với các phép toán cơ bản)
> Cho họ tập hợp $\mathcal{H} \subseteq 2^\Omega$.
> 1. Đóng với phép giao hữu hạn: Với mọi $A, B \in \mathcal{H} \implies A \cap B \in \mathcal{H}$.
> 2. Đóng với phép hiệu: Với mọi $A, B \in \mathcal{H} \implies A \setminus B \in \mathcal{H}$.
> 3. Đóng với phép hiệu chuẩn (proper difference): Với mọi $A, B \in \mathcal{H}$ thỏa mãn $B \subseteq A \implies A \setminus B \in \mathcal{H}$.
> 4. Đóng với giới hạn trên (hợp dãy tăng): Với mọi dãy tăng $A_1 \subseteq A_2 \subseteq \dots$ trong $\mathcal{H}$, ta có $\lim_{n \to \infty} A_n = \bigcup_{n=1}^\infty A_n \in \mathcal{H}$.

> [!def] (Hệ $\pi$ và Hệ $\lambda$)
> Cho không gian mẫu $\Omega \neq \emptyset$.
> - $\pi$-hệ: Là một họ $\mathcal{C} \subseteq 2^\Omega$ đóng với phép giao hữu hạn.
> - $\lambda$-hệ (Hệ Dynkin): Là một họ $\mathcal{H} \subseteq 2^\Omega$ thỏa mãn 3 tiên đề:
>    1. Chứa không gian mẫu: $\Omega \in \mathcal{H}$.
>    2. Đóng với phép hiệu chuẩn: Với mọi $A, B \in \mathcal{H}$ và $B \subseteq A \implies A \setminus B \in \mathcal{H}$.
>    3. Đóng với giới hạn trên: Với mọi dãy $\{A_n\}_{n=1}^\infty \subseteq \mathcal{H}$ thỏa mãn $A_n \uparrow A \implies A \in \mathcal{H}$.

> [!prp] (Đặc trưng hóa $\sigma$-đại số qua Hệ $\pi$ và Hệ $\lambda$)
> Cho không gian mẫu $\Omega \neq \emptyset$. Một họ tập hợp $\mathcal{A} \subseteq 2^\Omega$ là một $\sigma$-đại số khi và chỉ khi $\mathcal{A}$ vừa là một $\pi$-hệ vừa là một $\lambda$-hệ.

> [!prf]
> $(\implies)$ Giả sử $\mathcal{A}$ là một $\sigma$-đại số trên $\Omega$.
> 1. Vì $\mathcal{A}$ đóng với phép giao đếm được, nó hiển nhiên đóng với phép giao hai tập hữu hạn: $A, B \in \mathcal{A} \implies A \cap B \in \mathcal{A}$. Do đó $\mathcal{A}$ là một $\pi$-hệ.
> 2. Ta kiểm tra 3 tiên đề của $\lambda$-hệ:
>    - $\Omega \in \mathcal{A}$ (tiên đề trực tiếp của $\sigma$-đại số).
>    - Cho $A, B \in \mathcal{A}$ với $B \subseteq A$. Do $\mathcal{A}$ đóng với phép bù và giao hữu hạn, ta có $A \setminus B = A \cap B^c \in \mathcal{A}$. Vậy $\mathcal{A}$ đóng với phép hiệu chuẩn.
>    - Cho dãy tăng bất kỳ $\{A_n\}_{n=1}^\infty \subseteq \mathcal{A}$ thỏa mãn $A_n \uparrow A$. Giới hạn của dãy chính là hợp đếm được:
>      $$
>      A = \lim_{n \to \infty} A_n = \bigcup_{n=1}^\infty A_n
>      $$
>      Do $\mathcal{A}$ đóng với phép hợp đếm được nên $A \in \mathcal{A}$.
>    
>    Suy ra $\mathcal{A}$ là một $\lambda$-hệ.
> 
> $(\impliedby)$ Giả sử $\mathcal{A}$ đồng thời là một $\pi$-hệ và một $\lambda$-hệ. Ta kiểm tra 3 tiên đề của một $\sigma$-đại số:
> 1. **Chứa không gian mẫu:** $\Omega \in \mathcal{A}$ theo tiên đề 1 của $\lambda$-hệ.
> 2. **Đóng với phép bù:** Với mọi $A \in \mathcal{A}$, do $A \subseteq \Omega$ và $\Omega \in \mathcal{A}$, áp dụng tính đóng với hiệu chuẩn của $\lambda$-hệ ta có:
>    $$
>    A^c = \Omega \setminus A \in \mathcal{A}
>    $$
> 3. **Đóng với phép hợp đếm được:** Giả sử $\{A_n\}_{n=1}^\infty \subseteq \mathcal{A}$.
>    - Trước hết, ta chứng minh $\mathcal{A}$ đóng với phép hợp hữu hạn: Với $A_1, A_2 \in \mathcal{A}$, vì $\mathcal{A}$ đóng với phép bù và là $\pi$-hệ (đóng với giao hữu hạn), theo luật De Morgan:
>      $$
>      A_1 \cup A_2 = (A_1^c \cap A_2^c)^c \in \mathcal{A}
>      $$
>      Bằng quy nạp, mọi hợp hữu hạn $\bigcup_{k=1}^n A_k$ đều thuộc $\mathcal{A}$.
>    - Đặt dãy tổng bộ phận: $B_n = \bigcup_{k=1}^n A_k \in \mathcal{A}$. Khi đó dãy $\{B_n\}_{n=1}^\infty$ là một dãy tăng:
>      $$
>      B_1 \subseteq B_2 \subseteq B_3 \subseteq \dots
>      $$
>    - Áp dụng tính đóng với giới hạn trên của $\lambda$-hệ cho dãy tăng $\{B_n\}$:
>      $$
>      \bigcup_{n=1}^\infty A_n = \lim_{n \to \infty} B_n \in \mathcal{A}
>      $$
> 
> Vậy $\mathcal{A}$ thỏa mãn toàn bộ các tiên đề và là một $\sigma$-đại số trên $\Omega$.

> [!thm] (Định lý $\pi$-$\lambda$ của Dynkin)
> Cho không gian mẫu $\Omega \neq \emptyset$. Nếu $\mathcal{C}$ là một $\pi$-hệ, $\mathcal{H}$ là một $\lambda$-hệ, và $\mathcal{C} \subseteq \mathcal{H}$, thì:
> $$
> \sigma(\mathcal{C}) \subseteq \mathcal{H}
> $$

> [!prf]
> Gọi $\mathcal{H}(\mathcal{C})$ là $\lambda$-hệ nhỏ nhất chứa $\mathcal{C}$. Vì giao của một họ các $\lambda$-hệ bất kỳ luôn là một $\lambda$-hệ, $\mathcal{H}(\mathcal{C})$ tồn tại và hiển nhiên $\mathcal{C} \subseteq \mathcal{H}(\mathcal{C}) \subseteq \mathcal{H}$.
> 
> Ta sẽ chứng minh $\mathcal{H}(\mathcal{C})$ là một $\sigma$-đại số. Khi đó, do $\sigma(\mathcal{C})$ là $\sigma$-đại số nhỏ nhất chứa $\mathcal{C}$, ta suy ra $\sigma(\mathcal{C}) \subseteq \mathcal{H}(\mathcal{C}) \subseteq \mathcal{H}$.
> 
> Vì $\mathcal{H}(\mathcal{C})$ là một $\lambda$-hệ, nó chứa $\Omega$, đóng với phép hiệu chuẩn (suy ra đóng với phép lấy phần bù vì $A^c = \Omega \setminus A$), và đóng với hợp dãy tăng. Để là một $\sigma$-đại số, $\mathcal{H}(\mathcal{C})$ chỉ cần đóng với phép giao hữu hạn.
> 
> Với mỗi tập $A \subseteq \Omega$, đặt họ kiểm tra:
> $$
> \mathcal{D}_A = \{ B \in \mathcal{H}(\mathcal{C}) : A \cap B \in \mathcal{H}(\mathcal{C}) \}
> $$
> Nhận xét: Nếu $A \in \mathcal{H}(\mathcal{C})$, thì $\mathcal{D}_A$ là một $\lambda$-hệ:
> 1. $\Omega \in \mathcal{D}_A$ vì $A \cap \Omega = A \in \mathcal{H}(\mathcal{C})$.
> 2. Đóng với phép hiệu chuẩn: Với $B_1, B_2 \in \mathcal{D}_A$ và $B_1 \subseteq B_2$, ta có $A \cap (B_2 \setminus B_1) = (A \cap B_2) \setminus (A \cap B_1)$. Do $A \cap B_1 \subseteq A \cap B_2$ cùng thuộc $\mathcal{H}(\mathcal{C})$, hiệu chuẩn của chúng nằm trong $\mathcal{H}(\mathcal{C})$. Vậy $B_2 \setminus B_1 \in \mathcal{D}_A$.
> 3. Đóng với dãy tăng: Với $B_n \in \mathcal{D}_A$ thỏa $B_n \uparrow B$, ta có $(A \cap B_n) \uparrow (A \cap B)$. Do $A \cap B_n \in \mathcal{H}(\mathcal{C})$, hợp giới hạn của dãy cũng nằm trong $\mathcal{H}(\mathcal{C})$. Vậy $B \in \mathcal{D}_A$.
> 
> Ta chứng minh $\mathcal{H}(\mathcal{C})$ đóng với phép giao qua hai bước:
> - **Bước 1:** Cố định $C \in \mathcal{C}$. Với mọi $C' \in \mathcal{C}$, do $\mathcal{C}$ là $\pi$-hệ nên $C \cap C' \in \mathcal{C} \subseteq \mathcal{H}(\mathcal{C}) \implies C' \in \mathcal{D}_C \implies \mathcal{C} \subseteq \mathcal{D}_C$. Do $\mathcal{D}_C$ là $\lambda$-hệ và do tính tối tiểu của $\mathcal{H}(\mathcal{C})$, ta có $\mathcal{H}(\mathcal{C}) \subseteq \mathcal{D}_C$. Nghĩa là với mọi $B \in \mathcal{H}(\mathcal{C})$ và $C \in \mathcal{C}$ thì $B \cap C \in \mathcal{H}(\mathcal{C})$.
> - **Bước 2:** Cố định $B \in \mathcal{H}(\mathcal{C})$. Theo Bước 1, với mọi $C \in \mathcal{C}$ ta có $B \cap C \in \mathcal{H}(\mathcal{C}) \implies C \in \mathcal{D}_B \implies \mathcal{C} \subseteq \mathcal{D}_B$. Do $\mathcal{D}_B$ là $\lambda$-hệ, lại theo tính tối tiểu suy ra $\mathcal{H}(\mathcal{C}) \subseteq \mathcal{D}_B$. Nghĩa là với mọi $A, B \in \mathcal{H}(\mathcal{C})$ thì $A \cap B \in \mathcal{H}(\mathcal{C})$.
> 
> Vậy $\mathcal{H}(\mathcal{C})$ là $\pi$-hệ. Do đó $\mathcal{H}(\mathcal{C})$ là một $\sigma$-đại số.

> [!thm] (Đẳng thức cấu trúc $\lambda$-hệ nhỏ nhất)
> Cho $\mathcal{C}$ là một $\pi$-hệ chứa $\Omega$. Gọi $\mathcal{H}(\mathcal{C})$ là $\lambda$-hệ nhỏ nhất chứa $\mathcal{C}$. Khi đó:
> $$
> \mathcal{H}(\mathcal{C}) = \sigma(\mathcal{C})
> $$

> [!prf]
> - **Chiều 1 ($\sigma(\mathcal{C}) \subseteq \mathcal{H}(\mathcal{C})$):**
>   Vì $\mathcal{C}$ là một $\pi$-hệ và $\mathcal{H}(\mathcal{C})$ là một $\lambda$-hệ chứa $\mathcal{C}$, áp dụng trực tiếp Định lý $\pi$-$\lambda$ của Dynkin:
>   $$
>   \sigma(\mathcal{C}) \subseteq \mathcal{H}(\mathcal{C})
>   $$
> - **Chiều 2 ($\mathcal{H}(\mathcal{C}) \subseteq \sigma(\mathcal{C})$):**
>   $\sigma(\mathcal{C})$ là một $\sigma$-đại số nên nó chứa $\Omega$, đóng với phép hiệu chuẩn, và đóng với hợp dãy tăng. Do đó $\sigma(\mathcal{C})$ là một $\lambda$-hệ chứa $\mathcal{C}$. Vì $\mathcal{H}(\mathcal{C})$ là $\lambda$-hệ nhỏ nhất chứa $\mathcal{C}$, ta suy ra:
>   $$
>   \mathcal{H}(\mathcal{C}) \subseteq \sigma(\mathcal{C})
>   $$
> 
> Kết hợp hai chiều, ta được $\mathcal{H}(\mathcal{C}) = \sigma(\mathcal{C})$.

> [!def] (Lớp đơn điệu - Monotone Class)
> Một họ $\mathcal{H} \subseteq 2^\Omega$ được gọi là một lớp đơn điệu nếu nó đóng với cả giới hạn trên và giới hạn dưới. Cụ thể:
> 1. Đóng với giới hạn trên: Dãy tăng $A_n \uparrow A \implies A \in \mathcal{H}$.
> 2. Đóng với giới hạn dưới: Dãy giảm $F_n \downarrow F \implies F \in \mathcal{H}$.

> [!thm] (Định lý Halmos đối với lớp đơn điệu)
> Cho $\mathcal{C}$ là một đại số trên $\Omega$. Nếu $\mathcal{H}$ là một lớp đơn điệu chứa $\mathcal{C}$, thì:
> $$
> \sigma(\mathcal{C}) \subseteq \mathcal{H}
> $$

> [!prf]
> Gọi $\mathbf{m}(\mathcal{C})$ là lớp đơn điệu nhỏ nhất chứa $\mathcal{C}$. Ta có $\mathbf{m}(\mathcal{C}) \subseteq \mathcal{H}$.
> Ta chứng minh $\mathbf{m}(\mathcal{C})$ là một $\lambda$-hệ:
> 1. Do $\mathcal{C}$ là đại số nên $\Omega \in \mathcal{C} \subseteq \mathbf{m}(\mathcal{C})$.
> 2. Định nghĩa lớp đơn điệu bảo đảm $\mathbf{m}(\mathcal{C})$ đóng với giới hạn dãy tăng.
> 3. Để kiểm tra tính đóng với phép hiệu chuẩn, với mỗi $A \in \mathbf{m}(\mathcal{C})$, xét:
>    $$
>    \mathcal{D}_A = \{ B \in \mathbf{m}(\mathcal{C}) : A \setminus B \in \mathbf{m}(\mathcal{C}), B \setminus A \in \mathbf{m}(\mathcal{C}), A \cup B \in \mathbf{m}(\mathcal{C}) \}
>    $$
>    Dễ dàng kiểm tra $\mathcal{D}_A$ là một lớp đơn điệu. Với $A \in \mathcal{C}$, do $\mathcal{C}$ là đại số nên $\mathcal{C} \subseteq \mathcal{D}_A$, dẫn tới $\mathcal{D}_A = \mathbf{m}(\mathcal{C})$. Lặp lại cho $A \in \mathbf{m}(\mathcal{C})$, ta thu được $\mathcal{D}_A = \mathbf{m}(\mathcal{C})$ với mọi $A \in \mathbf{m}(\mathcal{C})$. Suy ra $\mathbf{m}(\mathcal{C})$ đóng với phép hiệu chuẩn.
> 
> Do đó $\mathbf{m}(\mathcal{C})$ là một $\lambda$-hệ. Vì đại số $\mathcal{C}$ đóng với giao hữu hạn nên $\mathcal{C}$ là một $\pi$-hệ. Áp dụng Định lý Dynkin cho cặp họ sinh $\mathcal{C}$ và $\lambda$-hệ $\mathbf{m}(\mathcal{C})$:
> $$
> \sigma(\mathcal{C}) \subseteq \mathbf{m}(\mathcal{C}) \subseteq \mathcal{H}
> $$

> [!def] (Hàm chỉ thị và Sự hội tụ của dãy biến cố)
> Cho $\Omega$ là không gian mẫu.
> 
> 1. Với mỗi tập con $A \subseteq \Omega$ ($A \in 2^\Omega$), **hàm chỉ thị** (*indicator function*) của $A$ được xác định bởi:
>     $$
>     \mathbb{1}_A(\omega) = \begin{cases} 1 & \text{nếu } \omega \in A, \\ 0 & \text{nếu } \omega \notin A. \end{cases}
>     $$
>     Ta viết gọn $\mathbb{1}_A$ thay cho $\mathbb{1}_A(\omega)$.
> 
> 2. Dãy các tập hợp $A_n \in \mathcal{A}$ được gọi là **hội tụ** về tập hợp $A$ (ký hiệu $A_n \to A$) nếu:
>     $$
>     \lim_{n \to \infty} \mathbb{1}_{A_n}(\omega) = \mathbb{1}_A(\omega), \quad \forall \omega \in \Omega.
>     $$
>     Đặc biệt, nếu dãy $A_n$ là dãy tăng (tương ứng, dãy giảm) dần về $A$, thì dãy đó cũng hội tụ về $A$ theo nghĩa trên.

> [!prp] (Đại Số Hàm Chỉ Thị)
> Cho không gian mẫu $\Omega$ và các tập con $A, B, A_n \subseteq \Omega$ ($n \ge 1$). Ta có:
> 
> 1. **Phép giao, tích đại số và cực tiểu:**
>    $$\mathbb{1}_{A \cap B}(\omega) = \mathbb{1}_A(\omega) \cdot \mathbb{1}_B(\omega) = \min\{\mathbb{1}_A(\omega), \mathbb{1}_B(\omega)\}, \quad \forall \omega \in \Omega$$
> 
> 2. **Phép lấy phần bù:**
>    $$\mathbb{1}_{A^c}(\omega) = 1 - \mathbb{1}_A(\omega), \quad \forall \omega \in \Omega$$
> 
> 3. **Phép hợp, cực đại và công thức bao hàm - loại trừ:**
>    $$\mathbb{1}_{A \cup B}(\omega) = \max\{\mathbb{1}_A(\omega), \mathbb{1}_B(\omega)\} = \mathbb{1}_A(\omega) + \mathbb{1}_B(\omega) - \mathbb{1}_{A \cap B}(\omega), \quad \forall \omega \in \Omega$$
>    Đặc biệt, nếu $A \cap B = \emptyset$ thì $\mathbb{1}_{A \cup B}(\omega) = \mathbb{1}_A(\omega) + \mathbb{1}_B(\omega)$.
> 
> 4. **Tính đơn điệu (Bảo toàn thứ tự bao hàm):**
>    $$A \subseteq B \iff \mathbb{1}_A(\omega) \le \mathbb{1}_B(\omega), \quad \forall \omega \in \Omega$$
> 
> 5. **Phép hiệu tập hợp:**
>    $$\mathbb{1}_{A \setminus B}(\omega) = \mathbb{1}_A(\omega) - \mathbb{1}_{A \cap B}(\omega) = \mathbb{1}_A(\omega)\big(1 - \mathbb{1}_B(\omega)\big), \quad \forall \omega \in \Omega$$
>    Đặc biệt, nếu $B \subseteq A$ thì $\mathbb{1}_{A \setminus B}(\omega) = \mathbb{1}_A(\omega) - \mathbb{1}_B(\omega)$.
> 
> 6. **Phép hợp rời đếm được ($\sigma$-cộng tính):**
>    Nếu dãy $\{A_n\}_{n=1}^\infty$ gồm các tập hợp đôi một rời nhau ($A_i \cap A_j = \emptyset$ khi $i \ne j$), thì:
>    $$\mathbb{1}_{\bigsqcup_{n=1}^\infty A_n}(\omega) = \sum_{n=1}^\infty \mathbb{1}_{A_n}(\omega), \quad \forall \omega \in \Omega$$
> 
> 7. **Bất đẳng thức dưới cộng tính:**
>    Với dãy $\{A_n\}_{n=1}^\infty$ bất kỳ (không nhất thiết rời nhau), ta luôn có:
>    $$\mathbb{1}_{\bigcup_{n=1}^\infty A_n}(\omega) \le \sum_{n=1}^\infty \mathbb{1}_{A_n}(\omega), \quad \forall \omega \in \Omega$$

> [!prf]
> 1. **Phép giao:**
>    - Nếu $\omega \in A \cap B$, thì $\omega \in A$ và $\omega \in B$, do đó $\mathbb{1}_A(\omega) = 1$ và $\mathbb{1}_B(\omega) = 1$. Khi đó $\mathbb{1}_A(\omega) \cdot \mathbb{1}_B(\omega) = 1 = \mathbb{1}_{A \cap B}(\omega)$ và $\min\{1, 1\} = 1$.
>    - Nếu $\omega \notin A \cap B$, ít nhất một trong hai giá trị $\mathbb{1}_A(\omega)$ hoặc $\mathbb{1}_B(\omega)$ bằng $0$, dẫn tới tích bằng $0 = \mathbb{1}_{A \cap B}(\omega)$ và $\min$ bằng $0$.
> 
> 2. **Phép bù:**
>    - Nếu $\omega \in A^c$ thì $\omega \notin A$, do đó $\mathbb{1}_A(\omega) = 0$ và $1 - \mathbb{1}_A(\omega) = 1 - 0 = 1 = \mathbb{1}_{A^c}(\omega)$.
>    - Nếu $\omega \notin A^c$ thì $\omega \in A$, do đó $\mathbb{1}_A(\omega) = 1$ và $1 - \mathbb{1}_A(\omega) = 1 - 1 = 0 = \mathbb{1}_{A^c}(\omega)$.
> 
> 3. **Phép hợp:**
>    - Theo luật De Morgan và các mục (1), (2):
>      $$\mathbb{1}_{A \cup B} = 1 - \mathbb{1}_{A^c \cap B^c} = 1 - (1 - \mathbb{1}_A)(1 - \mathbb{1}_B) = \mathbb{1}_A + \mathbb{1}_B - \mathbb{1}_A \mathbb{1}_B = \mathbb{1}_A + \mathbb{1}_B - \mathbb{1}_{A \cap B}.$$
>    - Mặt khác, $\omega \in A \cup B$ khi và chỉ khi ít nhất một trong hai giá trị $\mathbb{1}_A(\omega), \mathbb{1}_B(\omega)$ bằng $1$, điều này tương đương với $\max\{\mathbb{1}_A(\omega), \mathbb{1}_B(\omega)\} = 1$.
>    - Khi $A \cap B = \emptyset$, $\mathbb{1}_{A \cap B} = 0$, ta thu được $\mathbb{1}_{A \cup B} = \mathbb{1}_A + \mathbb{1}_B$.
> 
> 4. **Tính đơn điệu:**
>    - $(\implies)$ Giả sử $A \subseteq B$. Với $\omega \in A$, ta có $\omega \in B$, do đó $\mathbb{1}_A(\omega) = 1 = \mathbb{1}_B(\omega)$. Với $\omega \notin A$, $\mathbb{1}_A(\omega) = 0 \le \mathbb{1}_B(\omega)$ (vì $\mathbb{1}_B \ge 0$). Vậy $\mathbb{1}_A \le \mathbb{1}_B$.
>    - $(\impliedby)$ Giả sử $\mathbb{1}_A(\omega) \le \mathbb{1}_B(\omega)$ với mọi $\omega$. Nếu lấy $x \in A$, ta có $1 = \mathbb{1}_A(x) \le \mathbb{1}_B(x) \implies \mathbb{1}_B(x) = 1 \implies x \in B$. Vậy $A \subseteq B$.
> 
> 5. **Phép hiệu:**
>    Ta có $A \setminus B = A \cap B^c$. Áp dụng mục (1) và (2):
>    $$\mathbb{1}_{A \setminus B} = \mathbb{1}_{A \cap B^c} = \mathbb{1}_A \cdot \mathbb{1}_{B^c} = \mathbb{1}_A(1 - \mathbb{1}_B) = \mathbb{1}_A - \mathbb{1}_A \mathbb{1}_B = \mathbb{1}_A - \mathbb{1}_{A \cap B}.$$
>    Khi $B \subseteq A$, ta có $A \cap B = B$, nên $\mathbb{1}_{A \setminus B} = \mathbb{1}_A - \mathbb{1}_B$.
> 
> 6. **Phép hợp rời đếm được:**
>    Đặt $A = \bigsqcup_{n=1}^\infty A_n$. Cố định $\omega \in \Omega$:
>    - Nếu $\omega \in A$: Vì các tập $A_n$ đôi một rời nhau, tồn tại duy nhất một chỉ số $n_0 \ge 1$ sao cho $\omega \in A_{n_0}$, và $\omega \notin A_n$ với mọi $n \ne n_0$. Khi đó vế trái bằng $\mathbb{1}_A(\omega) = 1$. Vế phải là chuỗi:
>      $$\sum_{n=1}^\infty \mathbb{1}_{A_n}(\omega) = \mathbb{1}_{A_{n_0}}(\omega) + \sum_{n \ne n_0} \mathbb{1}_{A_n}(\omega) = 1 + 0 = 1.$$
>    - Nếu $\omega \notin A$: Khi đó $\omega \notin A_n$ với mọi $n \ge 1$. Do đó $\mathbb{1}_A(\omega) = 0$ và chuỗi $\sum_{n=1}^\infty \mathbb{1}_{A_n}(\omega) = \sum_{n=1}^\infty 0 = 0$.
>    Trong cả hai trường hợp, hai vế luôn bằng nhau tại mọi điểm $\omega \in \Omega$.
> 
> 7. **Bất đẳng thức dưới cộng tính:**
>    Đặt $U = \bigcup_{n=1}^\infty A_n$. Cố định $\omega \in \Omega$:
>    - Nếu $\omega \notin U$: $\omega \notin A_n$ với mọi $n$, nên vế trái bằng $0$ và vế phải bằng $\sum 0 = 0$, bất đẳng thức nghiệm đúng ($0 \le 0$).
>    - Nếu $\omega \in U$: Vế trái bằng $\mathbb{1}_U(\omega) = 1$. Vì $\omega \in \bigcup A_n$, tồn tại ít nhất một chỉ số $k$ sao cho $\omega \in A_k$, dẫn đến $\mathbb{1}_{A_k}(\omega) = 1$. Do chuỗi gồm các số hạng không âm:
>      $$\sum_{n=1}^\infty \mathbb{1}_{A_n}(\omega) \ge \mathbb{1}_{A_k}(\omega) = 1 = \mathbb{1}_U(\omega).$$
>    Bất đẳng thức được chứng minh.

> [!prp] (Tiêu Chuẩn Hội Tụ Của Dãy Hàm Chỉ Thị)
> Cho không gian mẫu $\Omega$ và $(A_n)_{n \ge 1}$ là một dãy các tập con tùy ý của $\Omega$.
> 
> 1. **Biểu diễn qua Cực trị (Supremum và Infimum):**
>    Với mỗi chỉ số $n \ge 1$, ta luôn có:
>    $$\mathbb{1}_{\bigcup_{k=n}^\infty A_k}(\omega) = \sup_{k \ge n} \mathbb{1}_{A_k}(\omega), \qquad \mathbb{1}_{\bigcap_{k=n}^\infty A_k}(\omega) = \inf_{k \ge n} \mathbb{1}_{A_k}(\omega), \quad \forall \omega \in \Omega$$
>    *(Hệ quả: Nếu $A_n \uparrow A$ thì $\mathbb{1}_A = \sup_{n \ge 1} \mathbb{1}_{A_n} = \lim_n \mathbb{1}_{A_n}$; nếu $A_n \downarrow A$ thì $\mathbb{1}_A = \inf_{n \ge 1} \mathbb{1}_{A_n} = \lim_n \mathbb{1}_{A_n}$).*
> 
> 2. **Biểu diễn giới hạn trên ($\limsup$) và giới hạn dưới ($\liminf$):**
>    $$\mathbb{1}_{\limsup_{n \to \infty} A_n}(\omega) = \limsup_{n \to \infty} \mathbb{1}_{A_n}(\omega), \qquad \mathbb{1}_{\liminf_{n \to \infty} A_n}(\omega) = \liminf_{n \to \infty} \mathbb{1}_{A_n}(\omega), \quad \forall \omega \in \Omega$$
> 
> 3. **Tiêu chuẩn tồn tại giới hạn:**
>    Dãy tập hợp $A_n$ hội tụ về tập $A$ (tức $\lim_{n \to \infty} \mathbb{1}_{A_n}(\omega) = \mathbb{1}_A(\omega), \, \forall \omega \in \Omega$) khi và chỉ khi:
>    $$\limsup_{n \to \infty} A_n = \liminf_{n \to \infty} A_n = A$$

> [!prf]
> 1. **Chứng minh (1) Biểu diễn cực trị:**
>    Cố định $\omega \in \Omega$ và $n \ge 1$:
>    - $\omega \in \bigcup_{k=n}^\infty A_k \iff \exists k_0 \ge n: \omega \in A_{k_0} \iff \exists k_0 \ge n: \mathbb{1}_{A_{k_0}}(\omega) = 1 \iff \sup_{k \ge n} \mathbb{1}_{A_k}(\omega) = 1$.
>      Nếu $\omega \notin \bigcup_{k=n}^\infty A_k$ thì $\mathbb{1}_{A_k}(\omega) = 0$ với mọi $k \ge n$, suy ra $\sup_{k \ge n} \mathbb{1}_{A_k}(\omega) = 0$.
>      Do đó $\mathbb{1}_{\bigcup_{k=n}^\infty A_k} = \sup_{k \ge n} \mathbb{1}_{A_k}$.
>    - Áp dụng luật De Morgan và tính chất phần bù $\mathbb{1}_{E^c} = 1 - \mathbb{1}_E$:
>      $$\mathbb{1}_{\bigcap_{k=n}^\infty A_k} = 1 - \mathbb{1}_{\bigcup_{k=n}^\infty A_k^c} = 1 - \sup_{k \ge n} (1 - \mathbb{1}_{A_k}) = \inf_{k \ge n} \mathbb{1}_{A_k}.$$
> 
> 2. **Chứng minh (2) Biểu diễn $\limsup$ và $\liminf$:**
>    Theo định nghĩa tập hợp và áp dụng trực tiếp kết quả mục (1) hai lần:
>    $$\mathbb{1}_{\limsup_{n \to \infty} A_n} = \mathbb{1}_{\bigcap_{n=1}^\infty \left(\bigcup_{k=n}^\infty A_k\right)} = \inf_{n \ge 1} \mathbb{1}_{\bigcup_{k=n}^\infty A_k} = \inf_{n \ge 1} \sup_{k \ge n} \mathbb{1}_{A_k} = \limsup_{n \to \infty} \mathbb{1}_{A_n}.$$
>    Hoàn toàn tương tự:
>    $$\mathbb{1}_{\liminf_{n \to \infty} A_n} = \mathbb{1}_{\bigcup_{n=1}^\infty \left(\bigcap_{k=n}^\infty A_k\right)} = \sup_{n \ge 1} \mathbb{1}_{\bigcap_{k=n}^\infty A_k} = \sup_{n \ge 1} \inf_{k \ge n} \mathbb{1}_{A_k} = \liminf_{n \to \infty} \mathbb{1}_{A_n}.$$
> 
> 3. **Chứng minh (3) Tiêu chuẩn hội tụ:**
>    Với mỗi $\omega \in \Omega$, dãy số thực $(\mathbb{1}_{A_n}(\omega))_{n \ge 1} \subset \{0, 1\}$ có giới hạn khi và chỉ khi $\limsup_n \mathbb{1}_{A_n}(\omega) = \liminf_n \mathbb{1}_{A_n}(\omega)$.
>    Kết hợp với mục (2), điều này tương đương với $\mathbb{1}_{\limsup A_n}(\omega) = \mathbb{1}_{\liminf A_n}(\omega) = \mathbb{1}_A(\omega)$ với mọi $\omega \in \Omega$, tức là $\limsup_{n \to \infty} A_n = \liminf_{n \to \infty} A_n = A$.

> [!def] (Độ đo)
> Cho $(\Omega, \mathcal{A})$ là một không gian đo được (với $\mathcal{A}$ là một $\sigma$-đại số trên $\Omega$). Một hàm tập hợp $\mu: \mathcal{A} \to [0, \infty]$ được gọi là một độ đo nếu nó thỏa mãn hai tiên đề:
> 1. $\mu(\emptyset) = 0$.
> 2. Tính $\sigma$-cộng tính: Với mọi dãy $\{A_n\}_{n=1}^\infty \subseteq \mathcal{A}$ gồm các tập hợp đôi một rời nhau, ta có:
>    $$
>    \mu\left( \bigcup_{n=1}^\infty A_n \right) = \sum_{n=1}^\infty \mu(A_n)
>    $$

> [!def] (Phân loại Độ đo: Hữu hạn, $\sigma$-Hữu hạn và Xác suất)
> Cho không gian độ đo $(\Omega, \mathcal{A}, \mu)$.
> 1. **Độ đo hữu hạn:** $\mu$ được gọi là một độ đo hữu hạn nếu độ đo của toàn không gian là hữu hạn:
>    $$
>    \mu(\Omega) < \infty
>    $$
> 2. **Độ đo $\sigma$-hữu hạn:** $\mu$ được gọi là $\sigma$-hữu hạn nếu tồn tại một dãy đếm được các tập $\{E_k\}_{k=1}^\infty \subseteq \mathcal{A}$ sao cho:
>    $$
>    \Omega = \bigcup_{k=1}^\infty E_k \quad \text{và} \quad \mu(E_k) < \infty, \quad \forall k \ge 1
>    $$
>    (Ta luôn có thể chọn dãy $\{E_k\}_{k=1}^\infty$ là một dãy tăng đơn điệu $E_k \uparrow \Omega$ hoặc đôi một rời nhau).
> 3. **Độ đo xác suất:** Nếu độ đo $\mu$ thỏa mãn thêm điều kiện chuẩn hóa $\mu(\Omega) = 1$, thì $\mu$ được gọi là một độ đo xác suất (ký hiệu là $\mathbb{P}$). 
> 
> Khi đó, bộ ba $(\Omega, \mathcal{A}, \mathbb{P})$ được gọi là một không gian xác suất, các phần tử trong $\mathcal{A}$ được gọi là các biến cố. Một tập $A \in \mathcal{A}$ được gọi là $\mathcal{A}$-đo được (hoặc biến cố đo được).

> [!thm] (Các tính chất cơ bản của độ đo)
> Cho độ đo $\mu$ trên không gian đo được $(\Omega, \mathcal{A})$. Với mọi $A, B \in \mathcal{A}$:
> 1. Tính đơn điệu: Nếu $A \subseteq B \implies \mu(A) \le \mu(B)$.
> 2. Tính cộng tính hữu hạn: Nếu $A \cap B = \emptyset \implies \mu(A \cup B) = \mu(A) + \mu(B)$.
> 3. Tính chất trừ: Nếu $A \subseteq B$ và $\mu(A) < \infty \implies \mu(B \setminus A) = \mu(B) - \mu(A)$.
> 4. Tính $\sigma$-dưới cộng tính: $\mu\left( \bigcup_{n=1}^\infty A_n \right) \le \sum_{n=1}^\infty \mu(A_n)$ với mọi dãy $\{A_n\}_{n=1}^\infty \subseteq \mathcal{A}$.

> [!prp] (Tính tương đương của các điều kiện liên tục của độ đo xác suất)
> Cho $(\Omega, \mathcal{A})$ là một không gian đo được. Giả sử ánh xạ $\mathbb{P} : \mathcal{A} \to [0, 1]$ thỏa mãn điều kiện chuẩn hóa $\mathbb{P}(\Omega) = 1$ và có tính cộng tính hữu hạn (tức là $\mathbb{P}(A \cup B) = \mathbb{P}(A) + \mathbb{P}(B)$ với mọi $A, B \in \mathcal{A}$ thỏa mãn $A \cap B = \emptyset$).
> 
> Khi đó, các mệnh đề sau đây là tương đương:
> 
> (i). Cộng tính đếm được ($\sigma$-additivity): 
>     Nếu $(A_n)_{n \ge 1}$ là một dãy các tập rời nhau từng đôi một trong $\mathcal{A}$, thì:
>     $$
>     \mathbb{P}\left(\bigcup_{n=1}^\infty A_n\right) = \sum_{n=1}^\infty \mathbb{P}(A_n)
>     $$
> (ii). Liên tục dưới tại $\emptyset$: 
>     Nếu $A_n \in \mathcal{A}$ với $A_{n+1} \subseteq A_n$ với mọi $n \ge 1$ và $\bigcap_{n=1}^\infty A_n = \emptyset$ (ký hiệu $A_n \downarrow \emptyset$), thì:
>     $$
>     \lim_{n \to \infty} \mathbb{P}(A_n) = 0 \quad (\text{ký hiệu } \mathbb{P}(A_n) \downarrow 0)
>     $$
> (iii). Liên tục dưới: 
>     Nếu $A_n \in \mathcal{A}$ với $A_{n+1} \subseteq A_n$ với mọi $n \ge 1$ và $\bigcap_{n=1}^\infty A_n = A$ (ký hiệu $A_n \downarrow A$), thì:
>     $$
>     \lim_{n \to \infty} \mathbb{P}(A_n) = \mathbb{P}(A) \quad (\text{ký hiệu } \mathbb{P}(A_n) \downarrow \mathbb{P}(A))
>     $$
> (iv). Liên tục trên tại $\Omega$: 
>     Nếu $A_n \in \mathcal{A}$ với $A_n \subseteq A_{n+1}$ với mọi $n \ge 1$ và $\bigcup_{n=1}^\infty A_n = \Omega$ (ký hiệu $A_n \uparrow \Omega$), thì:
>     $$
>     \lim_{n \to \infty} \mathbb{P}(A_n) = 1 \quad (\text{ký hiệu } \mathbb{P}(A_n) \uparrow 1)
>     $$
> (v). Liên tục trên: 
>     Nếu $A_n \in \mathcal{A}$ với $A_n \subseteq A_{n+1}$ với mọi $n \ge 1$ và $\bigcup_{n=1}^\infty A_n = A$ (ký hiệu $A_n \uparrow A$), thì:
>     $$
>     \lim_{n \to \infty} \mathbb{P}(A_n) = \mathbb{P}(A) \quad (\text{ký hiệu } \mathbb{P}(A_n) \uparrow \mathbb{P}(A))
>     $$

> [!prf]
> **Chứng minh $\text{(ii)} \iff \text{(iv)}$ và $\text{(iii)} \iff \text{(v)}$:**
> Theo luật De Morgan, nếu một dãy $A_{n} \downarrow A$ thì dãy bù $A_{n}^{c} \uparrow A^{c}$. Do giả thiết $\mathbb{P}$ có tính cộng hữu hạn và $\mathbb{P}(\Omega) = 1$, ta có công thức xác suất phần bù: 
> $$
> \mathbb{P}(A^{c}) = 1 - \mathbb{P}(A_{n}) \iff \mathbb{P}(A_{n}) = 1 - \mathbb{P}(A_{n}^{c})
> $$
> Do đó khi $A = \emptyset$, ta có $A^{c} = \Omega$. Dãy $A_{n} \downarrow \emptyset$ tương đương $A_{n}^{c} \uparrow \Omega$, nên $\mathbb{P}(A_{n}) \downarrow 0 \iff \mathbb{P}(A_{n}^{c}) = 1 - \mathbb{P}(A_{n}) \uparrow 1$. Vậy $\text{(ii)} \iff \text{(iv)}$.
> 
> Với tập $A$ bất kỳ, dãy $A_n \downarrow A$ tương đương $A_n^c \uparrow A^c$. Khi đó $\mathbb{P}(A_n) \downarrow \mathbb{P}(A) \iff \mathbb{P}(A_n^c) = 1 - \mathbb{P}(A_n) \uparrow 1 - \mathbb{P}(A) = \mathbb{P}(A^c)$. Vậy $\text{(iii)} \iff \text{(v)}$. 
> 
> **Chứng minh $\text{(iv)} \iff \text{(v)}$:**
> Chiều $\text{(v)} \implies \text{(iv)}$ là hiển nhiên bằng cách chọn trường hợp đặc biệt $A = \Omega$. 
>   
> Giả sử ta có $\text{(iv)}$ và dãy tăng $A_{n} \uparrow A$. Xét $B_{n} = A_{n} \cup A^{c}$, ta có $B_{n} \uparrow A \cup A^{c} = \Omega$. Áp dụng $\text{(iv)}$ cho $B_{n}$, ta được: 
> $$
> \lim_{ n \to \infty } \mathbb{P}(B_{n}) = 1
> $$
> Vì $A_{n} \subseteq A$ nên $A_{n} \cap A^{c} = \emptyset$. Sử dụng tính hữu hạn cộng tính, ta có: 
> $$
> \mathbb{P}(B_n) = \mathbb{P}(A_n \cup A^c) = \mathbb{P}(A_n) + \mathbb{P}(A^c)
> $$
> Lấy giới hạn $n \to \infty$: 
> $$
> 1 = \lim_{n \to \infty} \mathbb{P}(B_n) = \lim_{n \to \infty} \{\mathbb{P}(A_n) + \mathbb{P}(A^c)\} = \lim_{n \to \infty} \mathbb{P}(A_n) + \mathbb{P}(A^c)
> $$
> Ta suy ra $\lim_{ n \to \infty } \mathbb{P}(A_{n}) = 1 - \mathbb{P}(A^{c}) = \mathbb{P}(A)$, ta thu được $\text{(v)}$.
> 
> **Chứng minh $\text{(v)} \iff \text{(i)}$:**
> Giả sử có $\text{(v)}$. Xét dãy $(A_n)_{n \ge 1}$ các tập rời nhau từng đôi một ($A_n \cap A_m = \emptyset$ khi $n \ne m$). Đặt $B = \bigcup_{n = 1}^{\infty} A_{n}$ và xét dãy tổng bộ phận $B_{n} = \bigcup_{p = 1}^{n} A_{p}$. Ta có dãy $(B_{n})_{n \ge 1}$ là dãy tăng và $B_{n} \uparrow B$. Theo tính cộng tính hữu hạn, với mỗi $n$: 
> $$
> \mathbb{P}(B_n) = \sum_{p=1}^n \mathbb{P}(A_p)
> $$
> Lấy giới hạn $n \to \infty$: 
> $$
> \lim_{ n \to \infty } \mathbb{P}(B_{n}) = \sum_{p=1}^{\infty} \mathbb{P}(A_{p})
> $$
> Áp dụng tính chất liên tục trên $\text{(v)}$ cho dãy $B_{n} \uparrow B$, ta có $\lim_{n \to \infty} \mathbb{P}(B_n) = \mathbb{P}(B)$. Ta thu được $\text{(i)}$: 
> $$
> \mathbb{P}\left(\bigcup_{n=1}^\infty A_n\right) = \mathbb{P}(B) = \sum_{n=1}^\infty \mathbb{P}(A_n)
> $$
> 
> Bây giờ giả sử ta có $\text{(i)}$ và dãy tăng $A_{n} \uparrow A$. Đặt $B_{1} = A_{1}$, $B_{2} = A_{2} \setminus A_{1}$ và tổng quát $B_{n} = A_{n} \setminus A_{n - 1}$ với $n \ge 2$. Khi đó dãy $(B_{n})_{n \ge 1}$ rời nhau đôi một, $\bigcup_{n = 1}^{\infty} B_{n} = \bigcup_{n = 1}^{\infty} A_{n} = A$ và $\bigcup_{p=1}^n B_p = A_n$. Áp dụng tính cộng tính đếm được: 
> $$
> \mathbb{P}(A) = \mathbb{P}\left(\bigcup_{n=1}^\infty B_n\right) = \sum_{p=1}^\infty \mathbb{P}(B_p) = \lim_{n \to \infty} \sum_{p=1}^n \mathbb{P}(B_p)
> $$
> Mặt khác, do tính cộng tính hữu hạn, $\sum_{p=1}^{n} \mathbb{P}(B_{p}) = \mathbb{P}\left( \bigcup_{p = 1}^{n} B_{p} \right) = \mathbb{P}(A_n)$. Thay vào giới hạn trên: 
> $$
> \lim_{n \to \infty} \mathbb{P}(A_n) = \mathbb{P}(A)
> $$
> Vậy ta thu được $\text{(i)}$.

> [!thm] (Tính liên tục của độ đo xác suất dưới sự hội tụ của dãy biến cố)
> Cho $(\Omega, \mathcal{A}, \mathbb{P})$ là một không gian xác suất và $(A_n)_{n \ge 1}$ là dãy các biến cố trong $\mathcal{A}$ hội tụ về biến cố $A$ (tức là $A_n \to A$). Khi đó:
> 
> (i) $A \in \mathcal{A}$
> 
> (ii) Giới hạn của dãy xác suất tồn tại và bằng xác suất của tập giới hạn:
> $$
> \lim_{n \to \infty} \mathbb{P}(A_n) = \mathbb{P}(A)
> $$

> [!prf]
> $\text{(i)}$ Chứng minh $A \in \mathcal{A}$:
> Nhắc lại định nghĩa tập hợp của giới hạn trên và giới hạn dưới:
> $$
> \limsup_{n \to \infty} A_n = \bigcap_{n=1}^\infty \bigcup_{m \ge n} A_m, \qquad \liminf_{n \to \infty} A_n = \bigcup_{n=1}^\infty \bigcap_{m \ge n} A_m
> $$
> Vì $\mathcal{A}$ là một $\sigma$-đại số, $\mathcal{A}$ đóng kín dưới các phép toán lấy hợp đếm được và lấy giao đếm được. Do $A_n \in \mathcal{A}$ với mọi $n \ge 1$, ta suy ra:
> $$
> \limsup_{n \to \infty} A_n \in \mathcal{A} \quad \text{và} \quad \liminf_{n \to \infty} A_n \in \mathcal{A}
> $$
> Theo giả thiết, dãy $A_n$ hội tụ về $A$, nghĩa là dãy hàm chỉ thị hội tụ từng điểm $\lim_{n \to \infty} \mathbb{1}_{A_n}(\omega) = \mathbb{1}_A(\omega)$ với mọi $\omega \in \Omega$. Điều này tương đương với đẳng thức tập hợp:
> $$
> A = \limsup_{n \to \infty} A_n = \liminf_{n \to \infty} A_n
> $$
> Do đó, $A \in \mathcal{A}$.
> 
> $\text{(ii)}$ Chứng minh $\lim_{n \to \infty} \mathbb{P}(A_n) = \mathbb{P}(A)$:
> Với mỗi $n \ge 1$, ta xây dựng hai dãy tập hợp kẹp:
> $$
> B_n = \bigcap_{m \ge n} A_m \qquad \text{và} \qquad C_n = \bigcup_{m \ge n} A_m
> $$
> Dãy $(B_n)_{n \ge 1}$ là dãy tăng và hội tụ dần về $\liminf_{n \to \infty} A_n = A$ ($B_n \uparrow A$). Áp dụng tính chất liên tục của độ đo xác suất đối với dãy tăng:
> $$
> \lim_{n \to \infty} \mathbb{P}(B_n) = \mathbb{P}(A)
> $$
> Tương tự, dãy $(C_n)_{n \ge 1}$ là dãy giảm và hội tụ dần về $\limsup_{n \to \infty} A_n = A$ ($C_n \downarrow A$). Áp dụng tính chất liên tục của độ đo xác suất đối với dãy giảm:
> $$
> \lim_{n \to \infty} \mathbb{P}(C_n) = \mathbb{P}(A)
> $$
> Mặt khác, theo định nghĩa của $B_n$ và $C_n$, với mọi $n \ge 1$ ta luôn có:
> $$
> B_n \subseteq A_n \subseteq C_n
> $$
> Do tính đơn điệu của độ đo xác suất $\mathbb{P}$, ta có bất đẳng thức kẹp:
> $$
> \mathbb{P}(B_n) \le \mathbb{P}(A_n) \le \mathbb{P}(C_n)
> $$
> Cho $n \to \infty$ và áp dụng nguyên lý kẹp cho dãy số thực, ta kết luận:
> $$
> \lim_{n \to \infty} \mathbb{P}(A_n) = \mathbb{P}(A)
> $$

> [!thm] (Bổ đề Borel–Cantelli thứ nhất)
> Cho $(\Omega, \mathcal{A}, \mathbb{P})$ là một không gian xác suất và $(A_n)_{n \ge 1}$ là một dãy các biến cố trong $\mathcal{A}$. Xét biến cố $A_n$ xảy ra vô hạn lần ($A_n \text{ i.o.}$):
> $$A_\infty = \limsup_{n \to \infty} A_n = \bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k$$
> Nếu chuỗi xác suất hội tụ, tức là:
> $$\sum_{n=1}^\infty \mathbb{P}(A_n) < \infty$$
> thì xác suất để $A_n$ xảy ra vô hạn lần bằng $0$:
> $$\mathbb{P}\left(\limsup_{n \to \infty} A_n\right) = 0$$
> (Nói cách khác, hầu chắc chắn chỉ có nhiều nhất một số hữu hạn các biến cố $A_n$ xảy ra).

> [!prf]
> Đặt dãy biến cố $U_n = \bigcup_{k=n}^\infty A_k$. Nhận xét rằng $(U_n)_{n \ge 1}$ là dãy giảm và hội tụ dần về giới hạn trên:
> $$U_n \downarrow \limsup_{n \to \infty} A_n$$
> Áp dụng tính chất liên tục của độ đo xác suất đối với dãy giảm (mục (iii) của Tính tương đương của các điều kiện liên tục của độ đo xác suất):
> $$\mathbb{P}\left(\limsup_{n \to \infty} A_n\right) = \lim_{n \to \infty} \mathbb{P}(U_n) = \lim_{n \to \infty} \mathbb{P}\left(\bigcup_{k=n}^\infty A_k\right)$$
> Mặt khác, theo tính $\sigma$-dưới cộng tính của độ đo (Các tính chất cơ bản của độ đo):
> $$\mathbb{P}\left(\bigcup_{k=n}^\infty A_k\right) \le \sum_{k=n}^\infty \mathbb{P}(A_k)$$
> Do đó:
> $$0 \le \mathbb{P}\left(\limsup_{n \to \infty} A_n\right) \le \lim_{n \to \infty} \sum_{k=n}^\infty \mathbb{P}(A_k)$$
> Vì chuỗi số thực không âm $\sum_{k=1}^\infty \mathbb{P}(A_k) < \infty$ hội tụ, phần dư của chuỗi phải tiến về $0$ khi $n \to \infty$:
> $$\lim_{n \to \infty} \sum_{k=n}^\infty \mathbb{P}(A_k) = 0$$
> Theo nguyên lý kẹp, ta suy ra $\mathbb{P}(\limsup_{n \to \infty} A_n) = 0$.

> [!rem] Về chiều đảo và Bổ đề Borel–Cantelli thứ hai
> Chiều ngược lại của bổ đề trên nói chung **không đúng**: nếu $\sum_{n=1}^\infty \mathbb{P}(A_n) = \infty$, ta **chưa thể** kết luận $\mathbb{P}(\limsup A_n) = 1$.
> 
> *Phản ví dụ:* Xét không gian xác suất đều trên $\Omega = (0, 1)$ với độ đo Lebesgue. Chọn $A_n = (0, 1/2)$ với mọi $n \ge 1$. Khi đó $\sum_{n=1}^\infty \mathbb{P}(A_n) = \sum_{n=1}^\infty \frac{1}{2} = \infty$, nhưng $\limsup_{n \to \infty} A_n = (0, 1/2)$ nên $\mathbb{P}(\limsup A_n) = 1/2 \ne 1$.
> 
> Để chiều đảo nghiệm đúng, ta bắt buộc phải có thêm giả thiết **các biến cố $(A_n)_{n \ge 1}$ độc lập nhau** (nội dung của **Bổ đề Borel–Cantelli thứ hai**, được trình bày chi tiết trong chương Tính độc lập).

> [!obs] (Motivation: Sự tương thích Hệ $\pi$-$\lambda$ với Độ đo)
> Trong thực hành, việc kiểm tra trực tiếp một tính chất giải tích trên toàn bộ $\sigma$-đại số $\sigma(\mathcal{C})$ là bất khả thi vì $\sigma(\mathcal{C})$ chứa vô số tập hợp phức tạp không thể biểu diễn tường minh. Hệ $\pi$-$\lambda$ của Dynkin giải quyết triệt để vấn đề này nhờ sự tương thích 1-1 giữa cấu trúc $\lambda$-hệ với các tiên đề của độ đo:
> 
> 1. **$\Omega \in \mathcal{H}$** $\longleftrightarrow$ **Tính chuẩn hóa của độ đo:** Độ đo trên không gian xác suất hoặc không gian đo hữu hạn luôn xác định tại toàn không gian: $\mu_1(\Omega) = \mu_2(\Omega) < \infty$.
> 2. **Đóng với hiệu chuẩn ($B \subseteq A \implies A \setminus B \in \mathcal{H}$)** $\longleftrightarrow$ **Tính chất trừ của độ đo:** Khi $B \subseteq A$ và độ đo hữu hạn, ta có phép trừ tập hợp $\mu(A \setminus B) = \mu(A) - \mu(B)$, giúp đẳng thức độ đo tự động bảo toàn qua phép hiệu tập con.
> 3. **Đóng với giới hạn trên ($A_n \uparrow A \implies A \in \mathcal{H}$)** $\longleftrightarrow$ **Tính liên tục dưới của độ đo:** Với dãy tăng, độ đo cho phép hoán vị giới hạn $\mu(A) = \lim \mu(A_n)$, giúp đẳng thức độ đo bảo toàn qua phép hợp vô hạn.
> 
> Nhờ đó, họ các tập hợp thỏa mãn tính chất độ đo tạo thành một $\lambda$-hệ $\mathcal{H}$. Ta chỉ cần kiểm tra tính chất trên họ sinh $\mathcal{C}$ là $\pi$-hệ (chỉ cần đóng với phép giao hai tập), Định lý Dynkin sẽ tự động bảo đảm tính chất đúng trên toàn bộ $\sigma(\mathcal{C})$.

> [!rem] Nguyên Lý Tập Hợp Tốt (Good Sets Principle)
> Để chứng minh tính chất $\mathcal{P}(A)$ đúng với mọi $A \in \sigma(\mathcal{C})$:
> 
> 1. **Bước 1 (Lập họ Good Sets):** 
>    Đặt $\mathcal{G} = \{ A \in \sigma(\mathcal{C}) : \mathcal{P}(A) \text{ đúng} \}$.
> 
> 2. **Bước 2 (Kiểm tra cấu trúc đóng):** 
>    - *Chiến lược $\sigma$-đại số (đối tượng tập hợp, tạo ảnh, vết):* Kiểm tra $\mathcal{G}$ chứa $\Omega$, đóng với bù ($A^c$) và hợp đếm được ($\bigcup A_n$).
>    - *Chiến lược $\lambda$-hệ Dynkin (đối tượng giải tích, độ đo, tích phân):* Kiểm tra $\mathcal{G}$ chứa $\Omega$, đóng với hiệu chuẩn ($B \subseteq A \implies A \setminus B$) và hợp dãy tăng ($A_n \uparrow A$).
> 
> 3. **Bước 3 (Kiểm tra họ sinh & Kích hoạt):** 
>    Chứng minh $\mathcal{P}(C)$ đúng với mọi $C \in \mathcal{C}$ ($\mathcal{C} \subseteq \mathcal{G}$).
>    - Nếu $\mathcal{G}$ là $\sigma$-đại số $\implies \sigma(\mathcal{C}) \subseteq \mathcal{G}$ (tính tối tiểu).
>    - Nếu $\mathcal{G}$ là $\lambda$-hệ và $\mathcal{C}$ là $\pi$-hệ $\implies \sigma(\mathcal{C}) \subseteq \mathcal{G}$ (Định lý Dynkin).
>    
>    Suy ra $\mathcal{P}(A)$ đúng với mọi $A \in \sigma(\mathcal{C})$.


> [!thm] (Trace $\sigma$-algebra qua Hàm Chỉ Thị)
> Cho tập hợp $X \neq \emptyset$, họ tập con tùy ý $\mathcal{C} \subseteq 2^X$, và $A \subseteq X$. Đặt:
> $$
> \sigma(\mathcal{C}) \cap A \equiv \{ B \cap A : B \in \sigma(\mathcal{C}) \}
> $$
> Khi đó:
> 1. $\sigma(\mathcal{C}) \cap A$ là một $\sigma$-đại số trên không gian $A$.
> 2. $\sigma_A(\mathcal{C} \cap A) = \sigma(\mathcal{C}) \cap A$, trong đó $\sigma_A(\mathcal{C} \cap A)$ là $\sigma$-đại số trên $A$ sinh bởi họ vết $\mathcal{C} \cap A$.

> [!prf]
> Nhắc lại quan hệ đồng nhất giữa tập hợp và hàm chỉ thị: với mọi $B \subseteq X$, hàm chỉ thị của vết $B \cap A$ trên toàn không gian $X$ là:
> $$
> \mathbb{1}_{B \cap A} = \mathbb{1}_B \cdot \mathbb{1}_A.
> $$
> 
> **Chứng minh Ý 1: $\sigma(\mathcal{C}) \cap A$ là một $\sigma$-đại số trên $A$**
> Ta kiểm tra 3 tiên đề thông qua đại số hàm chỉ thị:
> 1. *Chứa toàn không gian $A$:* 
>    Do $X \in \sigma(\mathcal{C})$ nên $\mathbb{1}_{X \cap A} = \mathbb{1}_X \cdot \mathbb{1}_A = 1 \cdot \mathbb{1}_A = \mathbb{1}_A \implies X \cap A = A \in \sigma(\mathcal{C}) \cap A$.
> 2. *Đóng với phép bù trên $A$:* 
>    Lấy một phần tử tùy ý $E \in \sigma(\mathcal{C}) \cap A$. Khi đó tồn tại $B \in \sigma(\mathcal{C})$ sao cho $E = B \cap A$.
>    Phần bù của $E$ trong không gian $A$ có hàm chỉ thị là:
>    $$
>    \mathbb{1}_{A \setminus E} = \mathbb{1}_A - \mathbb{1}_E = \mathbb{1}_A - \mathbb{1}_{B \cap A} = \mathbb{1}_A - \mathbb{1}_B \cdot \mathbb{1}_A = (1 - \mathbb{1}_B)\mathbb{1}_A = \mathbb{1}_{B^c} \cdot \mathbb{1}_A = \mathbb{1}_{B^c \cap A}.
>    $$
>    Vì $B \in \sigma(\mathcal{C}) \implies B^c \in \sigma(\mathcal{C})$, suy ra $A \setminus E = B^c \cap A \in \sigma(\mathcal{C}) \cap A$.
> 3. *Đóng với hợp đếm được:* 
>    Cho dãy $\{E_n\}_{n \ge 1} \subseteq \sigma(\mathcal{C}) \cap A$. Với mỗi $n$, tồn tại $B_n \in \sigma(\mathcal{C})$ sao cho $E_n = B_n \cap A$.
>    Sử dụng tính chất hàm chỉ thị của hợp đếm được qua phép lấy $\sup$:
>    $$
>    \mathbb{1}_{\bigcup_{n=1}^\infty E_n} = \sup_{n \ge 1} \mathbb{1}_{E_n} = \sup_{n \ge 1} (\mathbb{1}_{B_n} \cdot \mathbb{1}_A) = \left( \sup_{n \ge 1} \mathbb{1}_{B_n} \right) \cdot \mathbb{1}_A = \mathbb{1}_{\bigcup_{n=1}^\infty B_n} \cdot \mathbb{1}_A = \mathbb{1}_{\left(\bigcup_{n=1}^\infty B_n\right) \cap A}.
>    $$
>    Vì $\sigma(\mathcal{C})$ đóng với hợp đếm được nên $\bigcup_{n=1}^\infty B_n \in \sigma(\mathcal{C})$, kéo theo $\bigcup_{n=1}^\infty E_n \in \sigma(\mathcal{C}) \cap A$.
> 
> Vậy $\sigma(\mathcal{C}) \cap A$ là một $\sigma$-đại số trên $A$.
> 
> **Chứng minh Ý 2:**
> - *Chiều $\subseteq$:* Do $\mathcal{C} \subseteq \sigma(\mathcal{C})$ nên $\mathcal{C} \cap A \subseteq \sigma(\mathcal{C}) \cap A$. Theo tính tối tiểu của $\sigma$-đại số sinh trên $A$, ta có ngay $\sigma_A(\mathcal{C} \cap A) \subseteq \sigma(\mathcal{C}) \cap A$.
> 
> - *Chiều $\supseteq$ (Good Sets bằng hàm chỉ thị):* 
>   Xét họ các tập con của $X$ mà vết của nó đo được trên $A$:
>   $$
>   \mathcal{G} \equiv \big\{ B \subseteq X : \mathbb{1}_{B \cap A} = \mathbb{1}_B \cdot \mathbb{1}_A \text{ là hàm chỉ thị của một tập thuộc } \sigma_A(\mathcal{C} \cap A) \big\}.
>   $$
>   Ta kiểm tra $\mathcal{G}$ là một $\sigma$-đại số trên $X$:
>   - *Toàn không gian:* $\mathbb{1}_X \cdot \mathbb{1}_A = \mathbb{1}_A$ ứng với tập $A \in \sigma_A(\mathcal{C} \cap A)$, nên $X \in \mathcal{G}$.
>   - *Phép bù:* Với $B \in \mathcal{G}$, ta có $\mathbb{1}_{B^c} \cdot \mathbb{1}_A = (1 - \mathbb{1}_B)\mathbb{1}_A = \mathbb{1}_A - \mathbb{1}_{B \cap A}$. Vì $\sigma_A(\mathcal{C} \cap A)$ đóng với phép hiệu, tập này thuộc $\sigma_A(\mathcal{C} \cap A)$, suy ra $B^c \in \mathcal{G}$.
>   - *Hợp đếm được:* Với $\{B_n\}_{n \ge 1} \subseteq \mathcal{G}$, hàm chỉ thị vết của hợp là:
>     $$
>     \mathbb{1}_{\bigcup_n B_n} \cdot \mathbb{1}_A = \sup_{n \ge 1} (\mathbb{1}_{B_n} \cdot \mathbb{1}_A).
>     $$
>     Đây là supremum của một dãy hàm chỉ thị các tập thuộc $\sigma_A(\mathcal{C} \cap A)$, tương ứng với hợp đếm được của chúng trong $\sigma_A(\mathcal{C} \cap A)$. Do đó $\bigcup_n B_n \in \mathcal{G}$.
>   
>   Vậy $\mathcal{G}$ là một $\sigma$-đại số trên $X$. Vì với mọi $C \in \mathcal{C}$ ta có $C \cap A \in \mathcal{C} \cap A \subseteq \sigma_A(\mathcal{C} \cap A)$ nên $\mathcal{C} \subseteq \mathcal{G}$.
>   Theo tính tối tiểu của $\sigma(\mathcal{C})$, ta có $\sigma(\mathcal{C}) \subseteq \mathcal{G}$, nghĩa là với mọi $B \in \sigma(\mathcal{C})$ thì $B \cap A \in \sigma_A(\mathcal{C} \cap A)$.
>   Do đó $\sigma(\mathcal{C}) \cap A \subseteq \sigma_A(\mathcal{C} \cap A)$.
> 
> Ghép hai chiều bao hàm, ta được đẳng thức cần chứng minh.

> [!thm] (Định Lý Về Tính Duy Nhất Của Độ Đo Mở Rộng Từ $\pi$-Hệ)
> Cho không gian đo được $(\Omega, \mathcal{A})$. Giả sử $\mathcal{C} \subseteq \mathcal{A}$ là một $\pi$-hệ sinh ra $\mathcal{A}$ (tức $\sigma(\mathcal{C}) = \mathcal{A}$).
> Cho $\mu_1$ và $\mu_2$ là hai độ đo trên $(\Omega, \mathcal{A})$ trùng nhau trên họ sinh $\mathcal{C}$:
> $$
> \mu_1(C) = \mu_2(C), \quad \forall C \in \mathcal{C}
> $$
> 
> Khi đó:
> 1. **Trường hợp hữu hạn:** Nếu $\mu_1(\Omega) = \mu_2(\Omega) < \infty$, thì $\mu_1$ và $\mu_2$ trùng nhau trên toàn bộ $\sigma$-đại số $\mathcal{A}$:
>    $$
>    \mu_1(A) = \mu_2(A), \quad \forall A \in \mathcal{A}
>  $$
> 
> 2. **Trường hợp $\sigma$-hữu hạn:** Nếu tồn tại một dãy $\{E_k\}_{k=1}^\infty \subseteq \mathcal{C}$ sao cho $E_k \uparrow \Omega$ và $\mu_1(E_k) = \mu_2(E_k) < \infty$ với mọi $k \ge 1$, thì $\mu_1$ và $\mu_2$ trùng nhau trên toàn bộ $\sigma$-đại số $\mathcal{A}$:
>    $$
>    \mu_1(A) = \mu_2(A), \quad \forall A \in \mathcal{A}
>    $$

> [!prf]
> **Chứng minh (1) Trường hợp hữu hạn:**
> Xét họ kiểm tra:
> $$
> \mathcal{H} = \{ A \in \mathcal{A} : \mu_1(A) = \mu_2(A) \}
> $$
> Theo giả thiết, $\mathcal{C} \subseteq \mathcal{H}$. Ta kiểm tra $\mathcal{H}$ là một $\lambda$-hệ Dynkin trên $\Omega$:
> - *Chứa toàn không gian:* Do $\mu_1(\Omega) = \mu_2(\Omega) < \infty$, suy ra $\Omega \in \mathcal{H}$.
> - *Đóng với hiệu chuẩn:* Cho $A, B \in \mathcal{H}$ thỏa mãn $B \subseteq A$. Vì độ đo hữu hạn, áp dụng tính chất trừ của độ đo:
>   $$
>   \mu_1(A \setminus B) = \mu_1(A) - \mu_1(B) = \mu_2(A) - \mu_2(B) = \mu_2(A \setminus B)
>   $$
>   Suy ra $A \setminus B \in \mathcal{H}$.
> - *Đóng với giới hạn tăng:* Cho dãy $\{A_n\}_{n \ge 1} \subseteq \mathcal{H}$ với $A_n \uparrow A$. Theo tính liên tục đối với dãy tăng:
>   $$
>   \mu_1(A) = \lim_{n \to \infty} \mu_1(A_n) = \lim_{n \to \infty} \mu_2(A_n) = \mu_2(A)
>   $$
>   Suy ra $A \in \mathcal{H}$.
> 
> Vậy $\mathcal{H}$ là một $\lambda$-hệ chứa $\pi$-hệ $\mathcal{C}$. Theo Định lý $\pi$-$\lambda$ của Dynkin:
> $$
> \sigma(\mathcal{C}) \subseteq \mathcal{H} \iff \mathcal{A} \subseteq \mathcal{H}
> $$
> Do đó $\mu_1(A) = \mu_2(A)$ với mọi $A \in \mathcal{A}$.
> 
> **Chứng minh (2) Trường hợp $\sigma$-hữu hạn:**
> Với mỗi chỉ số $k \ge 1$ cố định, xét ánh xạ vết độ đo:
> $$
> \mu_{1, k}(A) := \mu_1(A \cap E_k), \qquad \mu_{2, k}(A) := \mu_2(A \cap E_k), \quad \forall A \in \mathcal{A}
> $$
> Dễ thấy $\mu_{1, k}$ và $\mu_{2, k}$ là các độ đo hữu hạn trên $(\Omega, \mathcal{A})$ với:
> $$
> \mu_{1, k}(\Omega) = \mu_1(E_k) = \mu_2(E_k) = \mu_{2, k}(\Omega) < \infty
> $$
> Với mọi $C \in \mathcal{C}$, do $\mathcal{C}$ là $\pi$-hệ và $E_k \in \mathcal{C}$ nên $C \cap E_k \in \mathcal{C}$. Do đó:
> $$
> \mu_{1, k}(C) = \mu_1(C \cap E_k) = \mu_2(C \cap E_k) = \mu_{2, k}(C)
> $$
> Áp dụng kết quả Trường hợp (1) cho cặp độ đo hữu hạn $\mu_{1, k}$ và $\mu_{2, k}$, ta có:
> $$
> \mu_{1, k}(A) = \mu_{2, k}(A) \iff \mu_1(A \cap E_k) = \mu_2(A \cap E_k), \quad \forall A \in \mathcal{A}
> $$
> Với một tập $A \in \mathcal{A}$ bất kỳ, vì $E_k \uparrow \Omega$ nên $(A \cap E_k) \uparrow A$. Cho $k \to \infty$ và áp dụng tính liên tục đối với dãy tăng:
> $$
> \mu_1(A) = \lim_{k \to \infty} \mu_1(A \cap E_k) = \lim_{k \to \infty} \mu_2(A \cap E_k) = \mu_2(A)
> $$
> Vậy $\mu_1(A) = \mu_2(A)$ với mọi $A \in \mathcal{A}$.

> [!exm] (Ứng dụng: Tính duy nhất của độ đo xác suất qua hàm phân phối tích lũy)
> Cho $(\mathbb{R}, \mathcal{B}(\mathbb{R}))$ là không gian đo Borel trên tập số thực. Giả sử $\mathbb{P}_1$ và $\mathbb{P}_2$ là hai độ đo xác suất trên $\mathcal{B}(\mathbb{R})$ có cùng hàm phân phối tích lũy (CDF), tức là:  
> $$
> F_1(x) = \mathbb{P}_1((-\infty, x]) = \mathbb{P}_2((-\infty, x]) = F_2(x), \quad \forall x \in \mathbb{R}  
> $$
> Khi đó $\mathbb{P}_1$ và $\mathbb{P}_2$ trùng nhau trên toàn bộ $\sigma$-đại số Borel:  
> $$
> \mathbb{P}_1(B) = \mathbb{P}_2(B), \quad \forall B \in \mathcal{B}(\mathbb{R})  
> $$

> [!prf]
> - **Bước 1: Chọn $\pi$-hệ họ sinh $\mathcal{C}$**  
>   Xét họ các nửa khoảng vô hạn về bên trái:  
>   $$
>   \mathcal{C} = \{ (-\infty, x] : x \in \mathbb{R} \}
>   $$
>   Với hai phần tử bất kỳ $(-\infty, x], (-\infty, y] \in \mathcal{C}$, giả sử $x \le y$, ta có:  
>   $$
>   (-\infty, x] \cap (-\infty, y] = (-\infty, \min(x, y)] = (-\infty, x] \in \mathcal{C}
>   $$
>   Do đó $\mathcal{C}$ đóng với phép giao hữu hạn, tức $\mathcal{C}$ là một $\pi$-hệ. Đồng thời, họ $\mathcal{C}$ sinh ra toàn bộ $\mathcal{B}(\mathbb{R})$, nghĩa là $\sigma(\mathcal{C}) = \mathcal{B}(\mathbb{R})$.  
> 
> - **Bước 2: Thiết lập $\lambda$-hệ kiểm tra $\mathcal{H}$**  
>   Đặt họ tất cả các tập Borel mà tại đó hai độ đo nhận cùng giá trị:  
>   $$
>   \mathcal{H} = \{ B \in \mathcal{B}(\mathbb{R}) : \mathbb{P}_1(B) = \mathbb{P}_2(B) \}
>   $$
>   Ta kiểm tra $\mathcal{H}$ thỏa mãn 3 tiên đề của một $\lambda$-hệ:  
>   1. Chứa không gian mẫu $\mathbb{R}$: Do $\mathbb{P}_1$ và $\mathbb{P}_2$ là các độ đo xác suất, ta có $\mathbb{P}_1(\mathbb{R}) = 1 = \mathbb{P}_2(\mathbb{R}) \implies \mathbb{R} \in \mathcal{H}$.
>   2. Đóng với phép hiệu chuẩn: Cho $A, B \in \mathcal{H}$ thỏa mãn $B \subseteq A$. Do độ đo xác suất có giá trị hữu hạn, áp dụng tính chất trừ:
>      $$
>      \mathbb{P}_1(A \setminus B) = \mathbb{P}_1(A) - \mathbb{P}_1(B) = \mathbb{P}_2(A) - \mathbb{P}_2(B) = \mathbb{P}_2(A \setminus B)
>      $$
>      Suy ra $A \setminus B \in \mathcal{H}$.  
>   3. Đóng với giới hạn trên: Cho dãy $\{B_n\}_{n=1}^\infty \subseteq \mathcal{H}$ thỏa mãn $B_n \uparrow B$. Áp dụng tính liên tục dưới của độ đo:
>      $$
>      \mathbb{P}_1(B) = \lim_{n \to \infty} \mathbb{P}_1(B_n) = \lim_{n \to \infty} \mathbb{P}_2(B_n) = \mathbb{P}_2(B)
>      $$
>      Suy ra $B \in \mathcal{H}$.  
>   
>   Do đó $\mathcal{H}$ là một $\lambda$-hệ.  
> 
> - **Bước 3: Áp dụng Định lý $\pi$-$\lambda$ của Dynkin**  
>   Theo giả thiết đề bài, với mọi $x \in \mathbb{R}$, tập $I_x = (-\infty, x] \in \mathcal{C}$ thỏa mãn:  
>   $$
>   \mathbb{P}_1(I_x) = F_1(x) = F_2(x) = \mathbb{P}_2(I_x) \implies I_x \in \mathcal{H}
>   $$
>   Suy ra $\mathcal{C} \subseteq \mathcal{H}$.  
>   Vì $\mathcal{C}$ là $\pi$-hệ và $\mathcal{H}$ là $\lambda$-hệ, theo Định lý Dynkin:  
>   $$
>   \sigma(\mathcal{C}) \subseteq \mathcal{H} \iff \mathcal{B}(\mathbb{R}) \subseteq \mathcal{H}
>   $$
> 
> Vậy $\mathbb{P}_1(B) = \mathbb{P}_2(B)$ với mọi tập Borel $B \in \mathcal{B}(\mathbb{R})$.

# Biến ngẫu nhiên

> [!thm] (Cấu trúc Tập Vitali - Phản ví dụ cho việc đo trên $2^{\mathbb{R}}$)
> Xét đoạn $[0, 1]$ và định nghĩa một quan hệ tương đương $\sim$ trên đoạn này bởi:
> $$
> x \sim y \iff x - y \in \mathbb{Q}.
> $$
> Quan hệ này chia đoạn $[0, 1]$ thành các lớp tương đương rời nhau.
> 
> Theo Tiên đề Chọn, ta chọn ra một tập $V \subset [0, 1]$ chứa đúng một phần tử đại diện từ mỗi lớp tương đương, gọi là tập Vitali. Đặt tập các số hữu tỉ trong khoảng đối xứng là $Q = \mathbb{Q} \cap [-1, 1]$, vốn là một tập đếm được. Với mỗi $q \in Q$, xét bản tịnh tiến:
> $$
> V_q := V + q = \{v + q : v \in V\}.
> $$
> 
> Khi đó họ các tập $\{V_q\}_{q \in Q}$ rời nhau từng đôi một, bởi vì nếu tồn tại điểm chung $v_1 + q_1 = v_2 + q_2$ thì $v_1 - v_2 = q_2 - q_1 \in \mathbb{Q}$, kéo theo hai đại diện trùng nhau và $q_1 = q_2$. Đồng thời, phép hợp của chúng bị kẹp giữa hai đoạn:
> $$
> [0, 1] \subseteq \bigcup_{q \in Q} V_q \subseteq [-1, 2].
> $$
> 
> Giả sử tồn tại một độ đo $\mu$ trên $2^{\mathbb{R}}$ bảo toàn qua tịnh tiến và khớp với chiều dài hình học. Do $V_q$ là bản tịnh tiến của $V$, ta có $\mu(V_q) = \mu(V)$ với mọi $q \in Q$. Theo tính cộng đếm được:
> $$
> \mu([0, 1]) \le \sum_{q \in Q} \mu(V_q) \le \mu([-1, 2]) \iff 1 \le \sum_{q \in Q} \mu(V) \le 3.
> $$
> Nếu $\mu(V) = 0$ thì vế giữa triệt tiêu dẫn đến $1 \le 0$. Nếu $\mu(V) > 0$ thì tổng vô hạn đếm được các số dương phân kỳ tới vô cùng dẫn đến $+\infty \le 3$. Cả hai trường hợp đều mâu thuẫn, khẳng định tập Vitali $V$ không thể đo được.

> [!def] (Định Nghĩa $\sigma$-Đại Số Borel)
> Cho $(X, \tau)$ là một không gian tô-pô. $\sigma$-đại số Borel trên $X$, ký hiệu là $\mathcal{B}(X)$, là $\sigma$-đại số nhỏ nhất sinh bởi họ tất cả các tập mở trong $X$:
> $$
> \mathcal{B}(X) \equiv \sigma(\tau).
> $$
> Mỗi phần tử thuộc $\mathcal{B}(X)$ được gọi là một tập Borel.

> [!obs] ($\sigma$-Đại số Borel và Tính Đếm được)
> Trong không gian tô-pô $(X, \tau)$ như $\mathbb{R}^n$, mỗi tập mở $U \in \tau$ chứa vô hạn không đếm được các điểm thực và được biểu diễn tự nhiên qua phép hợp không đếm được:
> $$
> U = \bigcup_{x \in U} V_x \quad (V_x \in \tau).
> $$
> 
> Tuy nhiên, các tiên đề đo lường chỉ cho phép lấy hợp và giao trên các họ đếm được $\{A_k\}_{k=1}^\infty$. Nếu mở rộng sang hợp không đếm được tùy ý, cấu trúc sẽ phình to thành toàn bộ tập lũy thừa $2^X$ và chạm phải các tập nghịch lý kiểu Vitali.
> 
> Tính tách được giải quyết mâu thuẫn này: Do tồn tại tập con đếm được $D \subset X$ trù mật ($\overline{D} = X$), không gian sở hữu một cơ sở đếm được $\mathcal{B}_0 \subset \tau$ ($|\mathcal{B}_0| \le \aleph_0$). Theo định lý Lindelöf, mọi tập mở tùy ý $U \in \tau$ đều phân rã thành hợp đếm được của các phần tử trong $\mathcal{B}_0$:
> $$
> U = \bigcup_{B \in \mathcal{V}_U} B \quad (\mathcal{V}_U \subset \mathcal{B}_0 \text{ là một họ đếm được}).
> $$
> 
> Nhờ đó, $\sigma$-đại số Borel $\mathcal{B}(X) \equiv \sigma(\tau)$ thu gọn hệ sinh từ toàn bộ $\tau$ về họ cơ sở đếm được $\mathcal{B}_0$:
> $$
> \sigma(\tau) = \sigma(\mathcal{B}_0).
> $$
> 
> Lưu ý về bản chất lực lượng:
> * Hệ sinh ban đầu $\mathcal{B}_0$ là một họ đếm được các tập cơ sở hữu tỉ.
> * Nhưng bản thân $\sigma$-đại số Borel $\mathcal{B}(X)$ là một họ vô hạn không đếm được (lực lượng continuum $2^{\aleph_0}$), vì nó chứa toàn bộ các tập đơn tử $\{x\}$ với $x \in X$.

> [!prp] (Tính chất của Họ Kéo về - Pullback $\sigma$-algebra)
> Cho ánh xạ tập hợp $X: \Omega \to F$ và $(F, \mathcal{F})$ là một không gian đo được. Khi đó, họ tất cả các tạo ảnh:
> $$
> X^*(\mathcal{F}) \equiv \left\{ X^{-1}(B) : B \in \mathcal{F} \right\}
> $$
> là một $\sigma$-đại số trên không gian nguồn $\Omega$. Ta gọi $X^*(\mathcal{F})$ là **$\sigma$-đại số kéo về** (pullback $\sigma$-algebra) của $\mathcal{F}$ qua ánh xạ $X$.

> [!prf]
> Ta kiểm tra trực tiếp ba tiên đề của một $\sigma$-đại số trên $\Omega$:
> 1. **Chứa không gian mẫu:**
>    Do $F \in \mathcal{F}$, tạo ảnh của toàn bộ không gian đích là toàn bộ không gian nguồn:
>    $$
>    \Omega = X^{-1}(F) \in X^*(\mathcal{F}).
>    $$
> 2. **Đóng đối với phép lấy phần bù:**
>    Lấy tập $A \in X^*(\mathcal{F})$ tùy ý. Theo định nghĩa, tồn tại $B \in \mathcal{F}$ sao cho $A = X^{-1}(B)$. Khi đó, phần bù của $A$ trong $\Omega$ thỏa mãn tính chất bảo toàn tạo ảnh:
>    $$
>    A^c = \Omega \setminus X^{-1}(B) = X^{-1}(F \setminus B) = X^{-1}(B^c).
>    $$
>    Vì $\mathcal{F}$ là một $\sigma$-đại số trên $F$, ta có $B^c \in \mathcal{F}$, suy ra $A^c \in X^*(\mathcal{F})$.
> 3. **Đóng đối với phép hợp đếm được:**
>    Cho dãy tập hợp $\{A_n\}_{n \ge 1} \subseteq X^*(\mathcal{F})$. Với mỗi $n \ge 1$, tồn tại $B_n \in \mathcal{F}$ sao cho $A_n = X^{-1}(B_n)$. Sử dụng tính chất toán tử tạo ảnh bảo toàn phép hợp tùy ý:
>    $$
>    \bigcup_{n=1}^\infty A_n = \bigcup_{n=1}^\infty X^{-1}(B_n) = X^{-1}\left( \bigcup_{n=1}^\infty B_n \right).
>    $$
>    Do $\mathcal{F}$ đóng đối với hợp đếm được, tập $\bigcup_{n=1}^\infty B_n$ thuộc $\mathcal{F}$, kéo theo $\bigcup_{n=1}^\infty A_n \in X^*(\mathcal{F})$.
> 
> Vậy $X^*(\mathcal{F})$ là một $\sigma$-đại số trên $\Omega$.

> [!def] (Hàm Đo được)
> Cho hai không gian đo được $(E, \mathcal{E})$ và $(F, \mathcal{F})$. Ánh xạ $X: E \to F$ được gọi là **$\mathcal{E}/\mathcal{F}$-đo được** (hoặc hàm đo được) nếu $\sigma$-đại số kéo về của $\mathcal{F}$ qua $X$ hoàn toàn bị bao hàm trong hệ $\sigma$-đại số nguồn $\mathcal{E}$:
> $$
> X^*(\mathcal{F}) \subseteq \mathcal{E} \quad \Longleftrightarrow \quad X^{-1}(B) \in \mathcal{E}, \quad \forall B \in \mathcal{F}
> $$

> [!prp] (Tính Đo Được Của Hàm Chỉ Thị)
> Cho không gian đo được $(\Omega, \mathcal{A})$ và tập con $A \subseteq \Omega$. Ánh xạ chỉ thị $\mathbb{1}_A: \Omega \to \mathbb{R}$ là một hàm $\mathcal{A}/\mathcal{B}(\mathbb{R})$-đo được khi và chỉ khi $A \in \mathcal{A}$.

> [!prf]
> Ta chứng minh hai chiều tương đương:
> 
> - **Chiều $(\implies)$:**
>   Giả sử $\mathbb{1}_A$ là ánh xạ đo được. Tập đơn tử $\{1\}$ là tập đóng trong $\mathbb{R}$ nên $\{1\} \in \mathcal{B}(\mathbb{R})$. Theo định nghĩa hàm đo được, nghịch ảnh của nó phải thuộc $\mathcal{A}$:
>   $$\mathbb{1}_A^{-1}(\{1\}) = \{\omega \in \Omega : \mathbb{1}_A(\omega) = 1\} = A \in \mathcal{A}.$$
> 
> - **Chiều $(\impliedby)$:**
>   Giả sử $A \in \mathcal{A}$. Nhận xét rằng hàm chỉ thị $\mathbb{1}_A$ chỉ nhận đúng hai giá trị là $0$ và $1$, tức tập giá trị $\mathbb{1}_A(\Omega) \subseteq \{0, 1\}$.
>   Với mọi tập Borel tùy ý $B \in \mathcal{B}(\mathbb{R})$, nghịch ảnh $\mathbb{1}_A^{-1}(B) = \{\omega \in \Omega : \mathbb{1}_A(\omega) \in B\}$ phụ thuộc hoàn toàn vào việc $0$ và $1$ có thuộc $B$ hay không:
>   $$\mathbb{1}_A^{-1}(B) = \begin{cases} 
>   \emptyset & \text{nếu } 0 \notin B \text{ và } 1 \notin B, \\
>   A & \text{nếu } 0 \notin B \text{ và } 1 \in B, \\
>   A^c & \text{nếu } 0 \in B \text{ và } 1 \notin B, \\
>   \Omega & \text{nếu } 0 \in B \text{ và } 1 \in B.
>   \end{cases}$$
>   Vì $\mathcal{A}$ là một $\sigma$-đại số trên $\Omega$ và $A \in \mathcal{A}$, nên cả bốn tập $\emptyset$, $A$, $A^c = \Omega \setminus A$, và $\Omega$ đều thuộc $\mathcal{A}$.
>   Do đó, $\mathbb{1}_A^{-1}(B) \in \mathcal{A}$ với mọi $B \in \mathcal{B}(\mathbb{R})$, chứng tỏ $\mathbb{1}_A$ là hàm $\mathcal{A}$-đo được.

> [!thm] (Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh)
> Cho hai không gian đo được $(E, \mathcal{E})$ và $(F, \mathcal{F})$, cùng một họ tập con tùy ý $\mathcal{C} \subseteq 2^F$ sinh ra $\sigma$-đại số $\mathcal{F}$ (tức $\sigma(\mathcal{C}) = \mathcal{F}$).
> 
> Khi đó, ánh xạ $X: E \to F$ là $\mathcal{E}/\mathcal{F}$-đo được khi và chỉ khi tạo ảnh của mọi tập trong họ sinh $\mathcal{C}$ đều thuộc $\mathcal{E}$:
> $$
> X \text{ đo được} \iff X^{-1}(C) \in \mathcal{E}, \quad \forall C \in \mathcal{C}.
> $$

> [!prf]
> **Chiều ($\implies$):**
> Giả sử $X: E \to F$ là ánh xạ đo được. Theo định nghĩa, với mọi $B \in \mathcal{F}$ ta luôn có $X^{-1}(B) \in \mathcal{E}$. Vì $\mathcal{C} \subseteq \sigma(\mathcal{C}) = \mathcal{F}$, hiển nhiên với mọi $C \in \mathcal{C}$ ta đều có $X^{-1}(C) \in \mathcal{E}$.
> 
> **Chiều ($\impliedby$) (Chứng minh bằng Kỹ thuật Mở rộng $\mathcal{C}^\cap$ và Định lý $\pi$-$\lambda$ Dynkin):**
> Giả sử $X^{-1}(C) \in \mathcal{E}$ với mọi $C \in \mathcal{C}$. Ta sẽ chứng minh $X^{-1}(B) \in \mathcal{E}$ với mọi $B \in \mathcal{F}$ thông qua 4 bước:
> 
> - **Bước 1: Mở rộng $\mathcal{C}$ thành $\pi$-hệ $\mathcal{C}^\cap$**
>   Xét họ $\mathcal{C}^\cap$ gồm tất cả các giao hữu hạn các phần tử thuộc $\mathcal{C}$:
>   $$
>   \mathcal{C}^\cap \equiv \left\{ \bigcap_{i=1}^k C_i \;\middle|\; k \in \mathbb{N}^*, \, C_i \in \mathcal{C} \right\}.
>   $$
>   - *Tính chất $\pi$-hệ:* Với hai tập bất kỳ $A = \bigcap_{i=1}^k C_i \in \mathcal{C}^\cap$ và $B = \bigcap_{j=1}^m D_j \in \mathcal{C}^\cap$, giao của chúng là:
>     $$
>     A \cap B = \left( \bigcap_{i=1}^k C_i \right) \cap \left( \bigcap_{j=1}^m D_j \right) = C_1 \cap \dots \cap C_k \cap D_1 \cap \dots \cap D_m \in \mathcal{C}^\cap.
>     $$
>     Do đó $\mathcal{C}^\cap$ đóng đối với phép giao hữu hạn, tức $\mathcal{C}^\cap$ là một $\pi$-hệ trên $F$.
>   - *Bảo toàn $\sigma$-đại số sinh:* Do $\mathcal{C} \subseteq \mathcal{C}^\cap \subseteq \sigma(\mathcal{C})$, theo tính chất của $\sigma$-đại số sinh ta có $\sigma(\mathcal{C}^\cap) = \sigma(\mathcal{C}) = \mathcal{F}$.
> 
> - **Bước 2: Kiểm tra tính chất đo được trên $\pi$-hệ $\mathcal{C}^\cap$**
>   Lấy một tập tùy ý $A = \bigcap_{i=1}^k C_i \in \mathcal{C}^\cap$ (với $C_i \in \mathcal{C}$). Sử dụng tính chất bảo toàn phép giao của toán tử tạo ảnh:
>   $$
>   X^{-1}(A) = X^{-1}\left( \bigcap_{i=1}^k C_i \right) = \bigcap_{i=1}^k X^{-1}(C_i).
>   $$
>   Theo giả thiết, $X^{-1}(C_i) \in \mathcal{E}$ với mọi $i = 1, \dots, k$. Vì $\mathcal{E}$ là một $\sigma$-đại số trên không gian mẫu $E$, nó đóng đối với phép giao hữu hạn, suy ra:
>   $$
>   X^{-1}(A) = \bigcap_{i=1}^k X^{-1}(C_i) \in \mathcal{E}, \quad \forall A \in \mathcal{C}^\cap.
>   $$
> 
> - **Bước 3: Lập họ các "Tập hợp tốt" $\mathcal{L}$ và kiểm tra cấu trúc $\lambda$-hệ**
>   Xét họ tất cả các tập con trên không gian đích $F$ có tạo ảnh đo được trong $\mathcal{E}$:
>   $$
>   \mathcal{L} \equiv \big\{ B \subseteq F : X^{-1}(B) \in \mathcal{E} \big\}.
>   $$
>   Từ kết quả ở Bước 2, ta có ngay $\mathcal{C}^\cap \subseteq \mathcal{L}$. Ta kiểm tra $\mathcal{L}$ là một $\lambda$-hệ Dynkin trên $F$:
>   1. *Chứa không gian toàn phần:* Tạo ảnh của không gian đích $F$ là toàn bộ không gian mẫu $E$:
>      $$
>      X^{-1}(F) = E \in \mathcal{E} \implies F \in \mathcal{L}.
>      $$
>   2. *Đóng đối với phép hiệu chuẩn:* Cho $B_1, B_2 \in \mathcal{L}$ thỏa mãn $B_1 \subseteq B_2$. Do tạo ảnh bảo toàn phép hiệu:
>      $$
>      X^{-1}(B_2 \setminus B_1) = X^{-1}(B_2) \setminus X^{-1}(B_1).
>      $$
>      Vì $B_1, B_2 \in \mathcal{L}$ nên $X^{-1}(B_1), X^{-1}(B_2) \in \mathcal{E}$. Do $\mathcal{E}$ là $\sigma$-đại số trên $E$ (đóng với phép hiệu), ta có:
>      $$
>      X^{-1}(B_2 \setminus B_1) \in \mathcal{E} \implies B_2 \setminus B_1 \in \mathcal{L}.
>      $$
>   3. *Đóng đối với giới hạn tăng đếm được:* Cho dãy $\{B_n\}_{n \ge 1} \subseteq \mathcal{L}$ thỏa mãn $B_n \subseteq B_{n+1}$ với mọi $n \ge 1$. Do tạo ảnh bảo toàn phép hợp đếm được:
>      $$
>      X^{-1}\left( \bigcup_{n=1}^\infty B_n \right) = \bigcup_{n=1}^\infty X^{-1}(B_n).
>      $$
>      Vì mỗi $X^{-1}(B_n) \in \mathcal{E}$ và $\mathcal{E}$ đóng đối với hợp đếm được, ta có:
>      $$
>      \bigcup_{n=1}^\infty X^{-1}(B_n) \in \mathcal{E} \implies \bigcup_{n=1}^\infty B_n \in \mathcal{L}.
>      $$
>   Như vậy, $\mathcal{L}$ là một $\lambda$-hệ Dynkin trên $F$.
> 
> - **Bước 4: Áp dụng Định lý $\pi$-$\lambda$ Dynkin và Kết luận**
>   Do $\mathcal{C}^\cap$ là một $\pi$-hệ và $\mathcal{L}$ là một $\lambda$-hệ trên $F$ thỏa mãn $\mathcal{C}^\cap \subseteq \mathcal{L}$, theo Định lý $\pi$-$\lambda$ của Dynkin:
>   $$
>   \sigma(\mathcal{C}^\cap) \subseteq \mathcal{L}.
>   $$
>   Mặt khác, vì $\sigma(\mathcal{C}^\cap) = \mathcal{F}$, ta suy ra:
>   $$
>   \mathcal{F} \subseteq \mathcal{L}.
>   $$
>   Đẳng thức trên khẳng định rằng với mọi biến cố $B \in \mathcal{F}$, ta đều có $B \in \mathcal{L}$, tức là $X^{-1}(B) \in \mathcal{E}$.
>   Do đó, ánh xạ $X: E \to F$ là $\mathcal{E}/\mathcal{F}$-đo được.

> [!rem] (Chứng minh khác cho Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh) 
> Ta có thể chứng minh cho chiều đảo bằng cách chỉ ra họ *Good sets*: $\mathcal{L} \equiv \big\{ B \in \mathcal{F} : X^{-1}(B) \in \mathcal{E} \big\}$ là một $\sigma$-đại số trên $F$.
> 
> 1. **Kiểm tra bao hàm $\mathcal{C} \subseteq \mathcal{L}$:** 
>    Với mọi $C \in \mathcal{C}$, theo giả thiết ta có $X^{-1}(C) \in \mathcal{E}$. Đồng thời $\mathcal{C} \subseteq \sigma(\mathcal{C}) = \mathcal{F}$ nên $C \in \mathcal{F}$. Do đó $C \in \mathcal{L}$, điều này đúng với mọi $C \in \mathcal{C}$ nên ta có $\mathcal{C} \subseteq \mathcal{L}$.
> 
> 2. **Chứng minh $\mathcal{L}$ là một $\sigma$-đại số trên $F$:**
>    - *Chứa không gian mẫu:* $X^{-1}(F) = E \in \mathcal{E}$ và $F \in \mathcal{F}$, suy ra $F \in \mathcal{L}$.
>    - *Đóng với phép bù:* Lấy $B \in \mathcal{L}$, tức $B \in \mathcal{F}$ và $X^{-1}(B) \in \mathcal{E}$. Vì $\mathcal{F}$ và $\mathcal{E}$ là các $\sigma$-đại số, ta có $B^c \in \mathcal{F}$ và:
>      $$
>      X^{-1}(B^c) = \big(X^{-1}(B)\big)^c \in \mathcal{E} \implies B^c \in \mathcal{L}.
>      $$
>    - *Đóng với hợp đếm được:* Cho dãy $\{B_n\}_{n \ge 1} \subseteq \mathcal{L}$. Khi đó $B_n \in \mathcal{F}$ và $X^{-1}(B_n) \in \mathcal{E}$. Do tính chất bảo toàn phép hợp của tạo ảnh:
>      $$
>      \bigcup_{n=1}^\infty B_n \in \mathcal{F} \quad \text{và} \quad X^{-1}\left(\bigcup_{n=1}^\infty B_n\right) = \bigcup_{n=1}^\infty X^{-1}(B_n) \in \mathcal{E} \implies \bigcup_{n=1}^\infty B_n \in \mathcal{L}.
>      $$
> 
> 3. **Kết luận:**
>    Vì $\mathcal{L}$ là một $\sigma$-đại số trên $F$ chứa $\mathcal{C}$, theo tính chất tối tiểu của $\sigma$-đại số sinh $\sigma(\mathcal{C})$, ta có:
>    $$
>    \mathcal{F} = \sigma(\mathcal{C}) \subseteq \mathcal{L}.
>    $$
>    Mặt khác, theo định nghĩa thì $\mathcal{L} \subseteq \mathcal{F}$, do đó $\mathcal{L} = \mathcal{F}$. 
>    Điều này chứng tỏ $X^{-1}(B) \in \mathcal{E}$ với mọi $B \in \mathcal{F}$, hay $X$ là ánh xạ $\mathcal{E}/\mathcal{F}$-đo được.

> [!thm] (Tính Đo được của Hàm Liên tục trên Không gian Metric)
> Cho hai không gian metric $(E, d_E)$ và $(F, d_F)$, cùng các $\sigma$-đại số Borel tương ứng $\mathcal{B}(E)$ và $\mathcal{B}(F)$.
> 
> Nếu ánh xạ $X: E \to F$ liên tục thì $X$ là một ánh xạ $\mathcal{B}(E)/\mathcal{B}(F)$-đo được.

> [!prf]
> Đặt $\mathcal{T}_F$ là họ tất cả các tập mở trong $(F, d_F)$. Theo định nghĩa của $\sigma$-đại số Borel, $\mathcal{T}_F$ chính là họ sinh của $\mathcal{B}(F)$:
> $$
> \mathcal{B}(F) = \sigma(\mathcal{T}_F).
> $$
> 
> 1. **Kiểm tra tính đo được trên họ sinh $\mathcal{T}_F$:**
>    Lấy một phần tử tùy ý $V \in \mathcal{T}_F$ (tức $V$ là một tập mở bất kỳ trong $F$). 
>    Do $X$ là hàm liên tục, tạo ảnh của mọi tập mở qua $X$ là một tập mở trong $E$. Do đó:
>    $$
>    X^{-1}(V) \text{ là tập mở trong } E \implies X^{-1}(V) \in \mathcal{B}(E).
>    $$
> 
> 2. **Áp dụng Tiêu chuẩn họ sinh:**
>    Theo Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh:
>    $$
>    \left( \sigma(\mathcal{T}_F) = \mathcal{B}(F) \quad \text{và} \quad \forall V \in \mathcal{T}_F, \, X^{-1}(V) \in \mathcal{B}(E) \right) \implies X^{-1}(B) \in \mathcal{B}(E), \quad \forall B \in \mathcal{B}(F).
>    $$
> 
> Vậy $X$ là một ánh xạ $\mathcal{B}(E)/\mathcal{B}(F)$-đo được.

> [!prp] (Đặc trưng hóa Tính Đo được qua Họ các Khoảng Nửa vô hạn trên $\mathbb{R}$)
> Cho $(E, \mathcal{E})$ là một không gian đo được và $X: E \to \mathbb{R}$ là một ánh xạ nhận giá trị thực. Gọi $\mathcal{B}(\mathbb{R})$ là $\sigma$-đại số Borel trên $\mathbb{R}$.
> 
> Khi đó, hai mệnh đề sau là tương đương:
> * $X$ là ánh xạ $\mathcal{E}/\mathcal{B}(\mathbb{R})$-đo được (tức là $X^{-1}(B) \in \mathcal{E}$ với mọi $B \in \mathcal{B}(\mathbb{R})$).
> * $X^{-1}\big((-\infty, a]\big) \in \mathcal{E}$ với mọi $a \in \mathbb{R}$.

> [!prf]
> Ta chứng minh hai chiều tương đương:
> 
> **Chiều ($\implies$):**
> Giả sử $X$ là ánh xạ đo được. Với mỗi $a \in \mathbb{R}$, khoảng nửa vô hạn $(-\infty, a]$ là một tập đóng trong không gian metric $\mathbb{R}$, do đó $(-\infty, a] \in \mathcal{B}(\mathbb{R})$.
> Theo định nghĩa ánh xạ đo được, ta suy ra ngay $X^{-1}\big((-\infty, a]\big) \in \mathcal{E}$ với mọi $a \in \mathbb{R}$.
> 
> **Chiều ($\impliedby$):**
> Xét họ sinh gồm các khoảng nửa vô hạn đóng:
> $$
> \mathcal{C} \equiv \big\{ (-\infty, a] : a \in \mathbb{R} \big\}.
> $$
> Theo giả thiết, $X^{-1}(C) \in \mathcal{E}$ với mọi $C \in \mathcal{C}$. Để áp dụng Tiêu chuẩn họ sinh chứng minh $X$ đo được, ta cần chỉ ra:
> $$
> \sigma(\mathcal{C}) = \mathcal{B}(\mathbb{R}).
> $$
> 
> - **Chiều $\subseteq$:** Vì mỗi tập $(-\infty, a]$ đều là tập đóng nên thuộc $\mathcal{B}(\mathbb{R})$, ta có $\mathcal{C} \subseteq \mathcal{B}(\mathbb{R})$, kéo theo $\sigma(\mathcal{C}) \subseteq \mathcal{B}(\mathbb{R})$.
> 
> - **Chiều $\supseteq$:** Ta chứng minh mọi tập mở của $\mathbb{R}$ đều nằm trong $\sigma(\mathcal{C})$.
>   Với mọi $a \in \mathbb{R}$, ta biểu diễn khoảng mở vô hạn qua hợp đếm được tăng:
>   $$
>   (-\infty, a) = \bigcup_{n=1}^\infty \left(-\infty, a - \frac{1}{n}\right].
>   $$
>   Vì $\left(-\infty, a - \frac{1}{n}\right] \in \mathcal{C} \subseteq \sigma(\mathcal{C})$ và $\sigma(\mathcal{C})$ đóng với hợp đếm được, suy ra $(-\infty, a) \in \sigma(\mathcal{C})$.
>   Với mọi $b \in \mathbb{R}$, xét phần bù:
>   $$
>   (b, +\infty) = \mathbb{R} \setminus (-\infty, b] \in \sigma(\mathcal{C}).
>   $$
>   Xét khoảng mở bị chặn $(a, b)$ với $a < b$, ta lấy giao hữu hạn hai tia:
>   $$
>   (a, b) = (-\infty, b) \cap (a, +\infty) \in \sigma(\mathcal{C}).
>   $$
>   Xét một tập mở tùy ý $U \subseteq \mathbb{R}$. Đặt tập các điểm hữu tỉ trong $U$ là $U \cap \mathbb{Q} = \{r_n : n \in \mathbb{N}^*\}$ (đây là tập đếm được vì $\mathbb{Q}$ đếm được). Với mỗi $r_n \in U$, vì $U$ mở nên tồn tại ít nhất một bán kính hữu tỉ $\varepsilon_{nm} \in \mathbb{Q}^+$ sao cho $(r_n - \varepsilon_{nm}, r_n + \varepsilon_{nm}) \subseteq U$. Gom toàn bộ các khoảng mở hữu tỉ như vậy, ta có:
>   $$
>   \bigcup_{n=1}^\infty \bigcup_{m=1}^\infty (r_n - \varepsilon_{nm}, r_n + \varepsilon_{nm}) \subseteq U.
>   $$
>   Mặt khác, với mọi $x \in U$, tồn tại $\delta > 0$ sao cho $(x - \delta, x + \delta) \subseteq U$. Do $\mathbb{Q}$ trù mật trong $\mathbb{R}$, ta luôn tìm được $r_n \in \mathbb{Q}$ và bán kính $\varepsilon_{nm} \in \mathbb{Q}^+$ sao cho:
>   $$
>   x \in (r_n - \varepsilon_{nm}, r_n + \varepsilon_{nm}) \subseteq (x - \delta, x + \delta) \subseteq U.
>   $$
>   Do đó:
>   $$
>   U = \bigcup_{n=1}^\infty \bigcup_{m=1}^\infty (r_n - \varepsilon_{nm}, r_n + \varepsilon_{nm}).
>   $$
>   Do mỗi khoảng mở $(r_n - \varepsilon_{nm}, r_n + \varepsilon_{nm}) \in \sigma(\mathcal{C})$ và $\sigma(\mathcal{C})$ đóng đối với phép hợp đếm được, suy ra $U \in \sigma(\mathcal{C})$.
>   Vì mọi tập mở $U$ của $\mathbb{R}$ đều thuộc $\sigma(\mathcal{C})$, theo tính tối tiểu của $\sigma$-đại số Borel sinh bởi các tập mở, ta có $\mathcal{B}(\mathbb{R}) \subseteq \sigma(\mathcal{C})$.
> 
> **Kết luận:** Do đó $\sigma(\mathcal{C}) = \mathcal{B}(\mathbb{R})$.
> Áp dụng Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh, từ $X^{-1}(C) \in \mathcal{E}$ với mọi $C \in \mathcal{C}$, ta kết luận $X^{-1}(B) \in \mathcal{E}$ với mọi $B \in \mathcal{B}(\mathbb{R})$, tức $X$ là ánh xạ đo được.

> [!prp] (Tính Đo được của Hàm Hợp qua Ánh xạ Borel)
> Cho $(E, \mathcal{E})$ là một không gian đo được bất kỳ và $X_1, X_2, \dots, X_n: E \to \mathbb{R}$ là các hàm đo được nhận giá trị thực (tức là các ánh xạ $\mathcal{E}/\mathcal{B}(\mathbb{R})$-đo được).  
> 
> Nếu ánh xạ $f: \mathbb{R}^n \to \mathbb{R}$ là hàm đo được Borel (tức là $\mathcal{B}(\mathbb{R}^n)/\mathcal{B}(\mathbb{R})$-đo được), thì hàm hợp:  
> $$
> f(X_1, \dots, X_n): E \longrightarrow \mathbb{R}  
> $$
> xác định bởi $\omega \mapsto f\big(X_1(\omega), \dots, X_n(\omega)\big)$ cũng là một hàm $\mathcal{E}/\mathcal{B}(\mathbb{R})$-đo được.  

> [!prf]
> Xét họ các ô hình hộp có tọa độ đỉnh hữu tỉ:
> $$
> \mathcal{C} = \left\{ P = \prod_{i=1}^n (a_i, b_i) \;\middle\vert{}\; a_i, b_i \in \mathbb{Q}, \, a_i < b_i \right\}.
> $$
> Đặt $X = (X_1, \dots, X_n): E \to \mathbb{R}^n$. Với mỗi ô $P = \prod_{i = 1}^{n} (a_{i}, b_{i}) \in \mathcal{C}$, ta xét một điểm tùy ý $\omega \in E$: 
> $$
> \begin{align*}
> \omega \in X^{-1}(P) &\iff X(\omega) = (X_{1}(\omega), \dots, X_{n}(\omega)) \in (a_{1}, b_{1}) \times \dots \times (a_{n}, b_{n}) \\
> &\iff \forall i \in \{1, \dots, n\}: X_i(\omega) \in (a_i, b_i) \\
> &\iff \forall i \in \{1, \dots, n\}: \omega \in X_i^{-1}\big((a_i, b_i)\big) \\
> &\iff \omega \in \bigcap_{i = 1}^{n} X_i^{-1}\big((a_i, b_i)\big).
> \end{align*}
> $$
> Do đó ta có: 
> $$
> X^{-1}\left(\prod_{i=1}^n (a_i, b_i)\right) = \bigcap_{i=1}^n X_i^{-1}\big((a_i, b_i)\big).
> $$
> Vì mỗi $X_i$ là hàm đo được và $(a_i, b_i) \in \mathcal{B}(\mathbb{R})$ nên $X_i^{-1}\big((a_i, b_i)\big) \in \mathcal{E}$. Mặt khác $\mathcal{E}$ là $\sigma$-đại số nên đóng với phép giao hữu hạn, suy ra $X^{-1}(P) \in \mathcal{E}$ với mọi $P \in \mathcal{C}$.
> 
> Dựa vào tiêu chuẩn tính đo được qua họ sinh, ta chứng minh $\sigma(\mathcal{C}) = \mathcal{B}(\mathbb{R}^n)$:
> 
> - **Chiều $\subseteq$:**
>   Mỗi khoảng $(a_i, b_i)$ là tập mở trong $\mathbb{R}$, nên mỗi ô $P = \prod_{i=1}^n (a_i, b_i)$ là tập mở trong $\mathbb{R}^n$. Do $\mathcal{B}(\mathbb{R}^n)$ chứa toàn bộ các tập mở của $\mathbb{R}^n$, ta có $\mathcal{C} \subseteq \mathcal{B}(\mathbb{R}^n)$, kéo theo $\sigma(\mathcal{C}) \subseteq \mathcal{B}(\mathbb{R}^n)$.
> 
> - **Chiều $\supseteq$:** 
>   Lấy tập mở $U \subseteq \mathbb{R}^{n}$. Gọi $V$ là tập các ô $P = \prod_{i=1}^n (a_i, b_i)$ với $a_i, b_i \in \mathbb{Q}$ thỏa mãn $P \subset U$: 
>   $$
>   V = \big\{ P \in \mathcal{C} : P \subset U \big\}.
>   $$ 
>   Vì mỗi ô $P \in \mathcal{C}$ được xác định bởi $2n$ số hữu tỉ $a_i, b_i \in \mathbb{Q}$, mà tập $(\mathbb{Q} \times \mathbb{Q})^n$ là đếm được, nên $\mathcal{C}$ đếm được. Do đó, tập con $V \subseteq \mathcal{C}$ là một họ đếm được.
>   Ta chứng minh biểu diễn: 
>   $$
>   U = \bigcup_{P \in V} P.
>   $$
>   Bao hàm $\bigcup_{P \in V} P \subseteq U$ là hiển nhiên vì $P \subset U$ với mọi $P \in V$.
>   Ngược lại, lấy tùy ý $x \in U$ với $x = (x_{1}, \dots, x_{n})$. Vì $U$ mở, tồn tại quả cầu mở theo chuẩn cực đại: 
>   $$
>   B_{\infty}(x, r) = \prod_{i = 1}^{n} (x_{i} - r, x_{i} + r) \subseteq U.
>   $$
>   Do $\mathbb{Q}$ trù mật trong $\mathbb{R}$, trên mỗi trục $i \in \{1, \dots, n\}$ ta luôn chọn được $a_{i}, b_{i} \in \mathbb{Q}$ sao cho $x_i - r < a_i < x_i < b_i < x_i + r$.
>   Ghép $n$ trục tọa độ lại, ta thu được ô hữu tỉ $P_{x} = \prod_{i = 1}^{n}(a_{i}, b_{i}) \in \mathcal{C}$ thỏa mãn:
>   $$
>   x \in P_{x} \subseteq B_{\infty}(x, r) \subseteq U.
>   $$
>   Suy ra $P_x \in V$, dẫn đến $x \in \bigcup_{P \in V} P$. Vậy $U = \bigcup_{P \in V} P$.
>   Vì $V$ đếm được và mỗi $P \in \mathcal{C} \subseteq \sigma(\mathcal{C})$, tính đóng với hợp đếm được cho ta $U \in \sigma(\mathcal{C})$.
>   Do mọi tập mở $U$ của $\mathbb{R}^n$ đều thuộc $\sigma(\mathcal{C})$, ta có $\mathcal{B}(\mathbb{R}^n) \subseteq \sigma(\mathcal{C})$.
> 
> Suy ra $\sigma(\mathcal{C}) = \mathcal{B}(\mathbb{R}^n)$, chứng tỏ ánh xạ vector $X: E \to \mathbb{R}^n$ là $\mathcal{E}/\mathcal{B}(\mathbb{R}^n)$-đo được.
> Cuối cùng, vì $f: \mathbb{R}^n \to \mathbb{R}$ là $\mathcal{B}(\mathbb{R}^n)/\mathcal{B}(\mathbb{R})$-đo được, với mọi $B \in \mathcal{B}(\mathbb{R})$ ta có:
> $$
> (f \circ X)^{-1}(B) = X^{-1}\big(f^{-1}(B)\big) \in \mathcal{E}
> $$
> (vì $f^{-1}(B) \in \mathcal{B}(\mathbb{R}^n)$ và $X$ đo được). Do đó hàm hợp $f(X_1, \dots, X_n)$ là $\mathcal{E}/\mathcal{B}(\mathbb{R})$-đo được.

> [!rem] Phương Pháp Chứng Minh Tính Đo Được $f: (E, \mathcal{E}) \to (X, \mathcal{B}(X))$ trên Không Gian Tách Được
> Xét các mệnh đề dạng: *"ánh xạ $f: (E, \mathcal{E}) \to (X, \mathcal{B}(X))$ là đo được"*, trong đó $X$ là không gian metric tách được. Các ví dụ đã gặp:
> - $f: E \to \mathbb{R}$, họ sinh là các tia $(-\infty, a]$ (Đặc trưng hóa Tính Đo được qua Họ các Khoảng Nửa vô hạn trên $\mathbb{R}$).
> - $f = (X_1, \dots, X_n): E \to \mathbb{R}^n$, họ sinh là các hình hộp có đỉnh hữu tỉ (Tính Đo được của Hàm Hợp qua Ánh xạ Borel).
> - Ánh xạ nhận giá trị trong không gian metric tách được tổng quát, họ sinh là các quả cầu mở $B(d_k, q_m)$.
> 
> Theo Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh, chỉ cần kiểm tra $f^{-1}(C) \in \mathcal{E}$ trên một họ sinh $\mathcal{C}$ của $\mathcal{B}(X)$. Chỗ cần tính tách được là chứng minh $\sigma(\mathcal{C}) = \mathcal{B}(X)$: một tập mở bất kỳ là hợp không đếm được các tập mở, nhưng nhờ tách được, nó viết lại được thành hợp **đếm được** các tập cơ sở.
> 
> 1. **Bước 1: Kiểm tra tính đo được trên họ sinh cơ sở $\mathcal{C}$**
>    - Chọn họ sinh $\mathcal{C}$ gồm các tập cơ sở đơn giản (khoảng nửa vô hạn, quả cầu mở, hoặc hình hộp tích Descartes).
>    - Phân tích tạo ảnh $f^{-1}(C)$ với mỗi $C \in \mathcal{C}$ thành các phép toán đại số tập hợp đếm được (giao, hợp) trên các tập đo được trong $\mathcal{E}$, từ đó suy ra $f^{-1}(C) \in \mathcal{E}$.
> 
> 2. **Bước 2: Chứng minh $\sigma(\mathcal{C}) = \mathcal{B}(X)$**
>    - *Chiều $\sigma(\mathcal{C}) \subseteq \mathcal{B}(X)$:* chỉ ra mọi $C \in \mathcal{C}$ là tập mở (hoặc đóng) trong $X$. Vì $\mathcal{B}(X)$ chứa mọi tập mở và tập đóng nên $\mathcal{C} \subseteq \mathcal{B}(X)$, suy ra $\sigma(\mathcal{C}) \subseteq \mathcal{B}(X)$.
>    - *Chiều $\mathcal{B}(X) \subseteq \sigma(\mathcal{C})$:* chứng minh mọi tập mở $U \subseteq X$ thuộc $\sigma(\mathcal{C})$ nhờ tính tách được, qua bốn bước nhỏ:
>      1. *Dựng cơ sở đếm được $\mathcal{B}_0$:* vì $X$ tách được, tồn tại tập đếm được trù mật $D = \{d_k : k \in \mathbb{N}^*\}$. Kết hợp với $\mathbb{Q}^+ = \{q_m : m \in \mathbb{N}^*\}$, ta lập họ quả cầu mở đếm được $\mathcal{B}_0 = \{B(d_k, q_m) : k, m \in \mathbb{N}^*\}$. Ta cần $\mathcal{B}_0 \subseteq \sigma(\mathcal{C})$; điều này đúng nếu mỗi quả cầu $B(d_k, q_m)$ biểu diễn được qua các phép toán đếm được từ $\mathcal{C}$ (với $\mathcal{C}$ chính là họ quả cầu thì hiển nhiên).
>      2. *Lọc họ con đếm được $V$:* với mỗi tập mở $U$, đặt $V = \{B \in \mathcal{B}_0 : B \subseteq U\}$. Vì $\mathcal{B}_0$ đếm được nên $V$ đếm được.
>      3. *Phân rã $U = \bigcup_{B \in V} B$:* chiều "$\supseteq$" hiển nhiên. Chiều "$\subseteq$": với $x \in U$, tồn tại $\varepsilon > 0$ sao cho $B(x, \varepsilon) \subseteq U$. Chọn $q_m \in \mathbb{Q}^+$ với $q_m < \varepsilon/2$ và $d_k \in D$ với $d(x, d_k) < q_m$ (nhờ $D$ trù mật). Khi đó $x \in B(d_k, q_m) \subseteq B(x, \varepsilon) \subseteq U$ (bao hàm thứ hai do bất đẳng thức tam giác: $d(y, x) \le d(y, d_k) + d(d_k, x) < 2q_m < \varepsilon$), nên $B(d_k, q_m) \in V$.
>      4. *Kết luận:* $U$ là hợp đếm được các phần tử của $\sigma(\mathcal{C})$, nên $U \in \sigma(\mathcal{C})$. Vậy $\mathcal{B}(X) \subseteq \sigma(\mathcal{C})$.
> 
> 3. **Bước 3: Kết luận**
>    - Từ $\sigma(\mathcal{C}) = \mathcal{B}(X)$ ở Bước 2 và $f^{-1}(C) \in \mathcal{E}$ với mọi $C \in \mathcal{C}$ ở Bước 1, theo Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh, $f$ là ánh xạ $\mathcal{E}/\mathcal{B}(X)$-đo được.
> 
> **Các điểm cần lưu ý khi áp dụng:**
> 
> - Tính tách được chỉ dùng ở Bước 2, chiều $\mathcal{B}(X) \subseteq \sigma(\mathcal{C})$. Nếu $X$ không tách được, một tập mở có thể không viết được thành hợp đếm được các tập cơ sở, và $\sigma(\mathcal{C})$ có thể nhỏ hơn $\mathcal{B}(X)$.
> - Với $X = \mathbb{R}^n$, ta thường chọn $\mathcal{C}$ là hình hộp có đỉnh hữu tỉ (đã đếm được sẵn) hoặc tia $(-\infty, a]$; khi đó bước dựng $D$ và $\mathbb{Q}^+$ được thay bằng trực tiếp tính trù mật của $\mathbb{Q}$.
> - Nếu họ sinh $\mathcal{C}$ không đóng với giao, không cần đổi gì ở đây: Tiêu chuẩn họ sinh đã tự xử lý bằng cách mở rộng thành $\mathcal{C}^\cap$.

> [!prp] (Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn)
> Cho không gian đo được $(E, \mathcal{E})$ và $(f_n)_{n \ge 1}$ là dãy các hàm đo được nhận giá trị trong $[-\infty, +\infty]$ (tức các ánh xạ $\mathcal{E}/\mathcal{B}(\overline{\mathbb{R}})$-đo được).
> Khi đó, các hàm số sau đây đều là các hàm $\mathcal{E}$-đo được:
> 1. $\sup_{n \ge 1} f_n$ và $\inf_{n \ge 1} f_n$.
> 2. $\limsup_{n \to \infty} f_n$ và $\liminf_{n \to \infty} f_n$.
> 3. Nếu dãy $(f_n)$ hội tụ từng điểm về hàm số $f$ khi $n \to \infty$, thì hàm giới hạn $f = \lim_{n \to \infty} f_n$ cũng là một hàm $\mathcal{E}$-đo được.

> [!prf]
> 1. **Xét hàm số $g(x) = \sup_{n \ge 1} f_n(x)$:**
>    Với mỗi hằng số $a \in \mathbb{R}$, giá trị cực đại vượt quá $a$ khi và chỉ khi tồn tại ít nhất một phần tử thành phần vượt quá $a$:
>    $$
>    g(x) > a \iff \exists n \ge 1: f_n(x) > a \iff x \in \bigcup_{n=1}^\infty \{x \in E : f_n(x) > a\}.
>    $$
>    Do đó:
>    $$
>    \{x \in E : g(x) > a\} = \bigcup_{n=1}^\infty \{x \in E : f_n(x) > a\}.
>    $$
>    Vì mỗi $f_n$ là hàm đo được nên $\{f_n > a\} \in \mathcal{E}$. Vì $\mathcal{E}$ là $\sigma$-đại số đóng với hợp đếm được, suy ra $\{g > a\} \in \mathcal{E}$ với mọi $a \in \mathbb{R}$. Theo tiêu chuẩn họ sinh, $g = \sup_{n \ge 1} f_n$ là hàm đo được.
>    Tương tự đối với $\inf_{n \ge 1} f_n = -\sup_{n \ge 1} (-f_n)$, đây cũng là một hàm đo được.
> 
> 2. **Xét $\limsup$ và $\liminf$:**
>    Theo định nghĩa giải tích:
>    $$
>    \limsup_{n \to \infty} f_n = \inf_{k \ge 1} \left( \sup_{n \ge k} f_n \right), \qquad \liminf_{n \to \infty} f_n = \sup_{k \ge 1} \left( \inf_{n \ge k} f_n \right).
>    $$
>    Đặt $h_k = \sup_{n \ge k} f_n$. Theo kết quả ở mục 1, mỗi $h_k$ là một hàm đo được. Áp dụng tiếp mục 1 cho infimum đếm được của dãy $\{h_k\}_{k \ge 1}$, suy ra $\inf_{k \ge 1} h_k = \limsup_{n \to \infty} f_n$ là một hàm đo được. Lập luận hoàn toàn tương tự cho $\liminf_{n \to \infty} f_n$.
> 
> 3. **Xét giới hạn hội tụ từng điểm:**
>    Khi dãy hàm $(f_n)$ hội tụ từng điểm về $f$, giới hạn trên trùng với giới hạn dưới:
>    $$
>    f = \lim_{n \to \infty} f_n = \limsup_{n \to \infty} f_n = \liminf_{n \to \infty} f_n.
>    $$
>    Do đó, $f$ là một hàm đo được.

> [!def] (Biến ngẫu nhiên và $\sigma$-Đại số Sinh Bởi Biến Ngẫu Nhiên)
> Cho không gian xác suất $(\Omega, \mathcal{A}, \mathbb{P})$ và không gian đo Borel $(\mathbb{R}, \mathcal{B}(\mathbb{R}))$.
> 
> 1. Ánh xạ $X: \Omega \to \mathbb{R}$ được gọi là một **biến ngẫu nhiên** nếu nó là một ánh xạ $\mathcal{A}/\mathcal{B}(\mathbb{R})$-đo được:
>    $$
>    X^{-1}(B) = \{\omega \in \Omega : X(\omega) \in B\} \in \mathcal{A}, \quad \forall B \in \mathcal{B}(\mathbb{R})
>    $$
> 2. **$\sigma$-đại số sinh bởi biến ngẫu nhiên $X$**, ký hiệu là $\sigma(X)$, là $\sigma$-đại số con nhỏ nhất của $\mathcal{A}$ mà đối với nó $X$ vẫn là một hàm đo được. Cụ thể, $\sigma(X)$ chính là $\sigma$-đại số kéo về của $\mathcal{B}(\mathbb{R})$ qua $X$:
>    $$
>    \sigma(X) \equiv X^*\big(\mathcal{B}(\mathbb{R})\big) = \big\{ X^{-1}(B) : B \in \mathcal{B}(\mathbb{R}) \big\} \subseteq \mathcal{A}
>    $$
>    Về mặt xác suất, $\sigma(X)$ biểu diễn toàn bộ thông tin quan sát được từ biến ngẫu nhiên $X$.

> [!cor] ($\pi$-Hệ Cơ Sở Sinh Bởi Biến Ngẫu Nhiên)
> Cho biến ngẫu nhiên $X: (\Omega, \mathcal{A}) \to (\mathbb{R}, \mathcal{B}(\mathbb{R}))$. Xét họ các biến cố:
> $$
> \mathcal{C}_X \equiv \big\{ \{X \le x\} : x \in \mathbb{R} \big\} = \big\{ X^{-1}\big((-\infty, x]\big) : x \in \mathbb{R} \big\}.
> $$
> Khi đó:
> 1. $\mathcal{C}_X$ là một $\pi$-hệ trên $\Omega$.
> 2. $\mathcal{C}_X$ sinh ra toàn bộ $\sigma$-đại số của biến ngẫu nhiên $X$:
>    $$
>    \sigma(\mathcal{C}_X) = \sigma(X).
>    $$

> [!prf]
> 1. Với hai biến cố bất kỳ $\{X \le x_1\}, \{X \le x_2\} \in \mathcal{C}_X$, ta có:
>    $$
>    \{X \le x_1\} \cap \{X \le x_2\} = \{X \le \min(x_1, x_2)\} \in \mathcal{C}_X.
>    $$
>    Do đó $\mathcal{C}_X$ đóng với phép giao hai tập hữu hạn, tức $\mathcal{C}_X$ là một $\pi$-hệ.
> 2. Đặt $\mathcal{C} = \{(-\infty, x] : x \in \mathbb{R}\}$. Theo mệnh đề đặc trưng hóa qua khoảng nửa vô hạn đã chứng minh ở trên, ta có $\sigma(\mathcal{C}) = \mathcal{B}(\mathbb{R})$.
>    Sử dụng tính chất của toán tử tạo ảnh và $\sigma$-đại số sinh:
>    $$
>    \sigma(\mathcal{C}_X) = \sigma\big(X^{-1}(\mathcal{C})\big) = X^{-1}\big(\sigma(\mathcal{C})\big) = X^{-1}\big(\mathcal{B}(\mathbb{R})\big) = \sigma(X).
>    $$
>    Đẳng thức được xác lập.

> [!def] (Độ Đo Đẩy - Pushforward Measure & Phân Phối Xác Suất)
> Cho không gian đo $(\Omega, \mathcal{A}, \mu)$ và không gian đo được $(F, \mathcal{F})$. Giả sử $X: \Omega \to F$ là một ánh xạ $\mathcal{A}/\mathcal{F}$-đo được.
> 
> 1. **Độ đo đẩy (Pushforward Measure):** Ánh xạ $X$ cảm sinh một độ đo trên không gian đích $(F, \mathcal{F})$, ký hiệu là $X_*\mu$ (hoặc $\mu \circ X^{-1}$), định nghĩa bởi:
>    $$
>    (X_*\mu)(B) \equiv \mu\big(X^{-1}(B)\big), \quad \forall B \in \mathcal{F}
>    $$
> 2. **Phân phối xác suất (Law of a Random Variable):** Khi $(\Omega, \mathcal{A}, \mathbb{P})$ là một không gian xác suất, độ đo đẩy $X_*\mathbb{P}$ trên $(F, \mathcal{F})$ là một độ đo xác suất và được gọi là **phân phối** (hay luật xác suất) của biến ngẫu nhiên $X$, thường ký hiệu là $\mathbb{P}^X$:
>    $$
>    \mathbb{P}^X(B) \equiv \mathbb{P}\big(X^{-1}(B)\big) = \mathbb{P}(X \in B), \quad \forall B \in \mathcal{F}
>    $$

> [!prp] (Tính Chất Hợp Lệ Của Độ Đo Đẩy)
> Cho không gian đo $(\Omega, \mathcal{A}, \mu)$ và ánh xạ đo được $X: (\Omega, \mathcal{A}) \to (F, \mathcal{F})$. Khi đó ánh xạ tập hợp $X_*\mu: \mathcal{F} \to [0, \infty]$ thực sự là một độ đo trên $(F, \mathcal{F})$. Đặc biệt, nếu $\mu$ là độ đo xác suất thì $X_*\mu$ cũng là một độ đo xác suất.

> [!prf]
> Ta kiểm tra 2 tiên đề của một độ đo trên $(F, \mathcal{F})$:
> 1. *Tập rỗng:* Do $X^{-1}(\emptyset) = \emptyset$ và $\mu$ là một độ đo:
>    $$
>    (X_*\mu)(\emptyset) = \mu\big(X^{-1}(\emptyset)\big) = \mu(\emptyset) = 0.
>    $$
> 2. *Tính $\sigma$-cộng tính:* Cho dãy $\{B_n\}_{n=1}^\infty \subseteq \mathcal{F}$ gồm các tập hợp đôi một rời nhau ($B_i \cap B_j = \emptyset$ với $i \ne j$).
>    Sử dụng tính chất bảo toàn phép giao và hợp đếm được của toán tử tạo ảnh:
>    $$
>    X^{-1}(B_i) \cap X^{-1}(B_j) = X^{-1}(B_i \cap B_j) = X^{-1}(\emptyset) = \emptyset, \quad \forall i \ne j
>    $$
>    và:
>    $$
>    X^{-1}\left( \bigcup_{n=1}^\infty B_n \right) = \bigcup_{n=1}^\infty X^{-1}(B_n).
>    $$
>    Do đó $\{X^{-1}(B_n)\}_{n=1}^\infty$ là một dãy các tập rời nhau đôi một trong $\mathcal{A}$. Áp dụng tính $\sigma$-cộng tính của độ đo $\mu$:
>    $$
>    (X_*\mu)\left( \bigcup_{n=1}^\infty B_n \right) = \mu\left( X^{-1}\left( \bigcup_{n=1}^\infty B_n \right) \right) = \mu\left( \bigcup_{n=1}^\infty X^{-1}(B_n) \right) = \sum_{n=1}^\infty \mu\big(X^{-1}(B_n)\big) = \sum_{n=1}^\infty (X_*\mu)(B_n).
>    $$
>    Vậy $X_*\mu$ là một độ đo trên $(F, \mathcal{F})$.
> 
> Cuối cùng, nếu $\mu(\Omega) = 1$, ta có $(X_*\mu)(F) = \mu(X^{-1}(F)) = \mu(\Omega) = 1$, chứng tỏ $X_*\mu$ là một độ đo xác suất.