
> [!def] Thị trường Phái sinh (Derivatives Market)
> Thị trường Phái sinh là phân hệ thị trường tài chính nơi giao dịch các hợp đồng mà giá trị được xác định từ giá của một tài sản cơ sở (underlying asset) đã được giao dịch trên **Thị trường Giao ngay**, chẳng hạn trái phiếu, chỉ số cổ phiếu, cổ phiếu hay ngoại tệ. Giá của công cụ phái sinh được ràng buộc với giá giao ngay bởi **Nguyên lý Không kinh doanh Chênh lệch giá**, do đó mọi công thức định giá đều quy về việc so sánh hai cách sở hữu cùng một dòng tiền.
>
> **Toàn cảnh phân loại qua lăng kính 5W1H:**
> - **What (Giao dịch tài sản gì?):** Các hợp đồng phái sinh chuẩn hóa hoặc thiết kế riêng (Hợp đồng Kỳ hạn, Hợp đồng Tương lai, Hợp đồng Quyền chọn, Hợp đồng Hoán đổi) trên tài sản cơ sở là công cụ nợ, cổ phiếu, chỉ số, ngoại tệ hoặc hàng hóa.
> - **Where (Giao dịch ở đâu?):** Trên Sở giao dịch có tổ chức (Exchanges như CME Group, CBOE) với Trung tâm Thanh toán Bù trừ bảo chứng, hoặc qua thị trường phi tập trung (OTC) giữa các ngân hàng đầu tư, ngân hàng thương mại và khách hàng tổ chức.
> - **When (Thời hạn đáo hạn và thanh toán?):** Đáo hạn tại các mốc thời gian xác định trong tương lai; cơ chế thanh toán gồm đánh giá lại hằng ngày (HĐTL), thanh toán phí ban đầu kèm quyền thực hiện tại hoặc đến đáo hạn (Quyền chọn), hoặc thanh toán bù trừ định kỳ (Hoán đổi).
> - **Why (Mục đích tham gia?):** Phòng ngừa rủi ro (Hedging) biến động giá/lãi suất/tỷ giá, đầu cơ (Speculation) tận dụng đòn bẩy, kinh doanh chênh lệch giá (Arbitrage) và tái cấu trúc dòng tiền tài sản/nợ.
> - **How (Cơ chế định giá cốt lõi?):** Vận hành dựa trên **Nguyên lý Không kinh doanh Chênh lệch giá** (so sánh danh mục sao chép), mô hình chi phí nắm giữ, ngang giá quyền chọn và kỳ vọng chiết khấu dưới xác suất trung hòa rủi ro.

> [!rem] Nhắc nhanh Ký hiệu
> Các ký hiệu dưới đây được sử dụng xuyên suốt note **Thị trường Phái sinh**. Các ký hiệu lãi suất ($\delta$, $v(t)$, $s_t$, $f_{t_1,t_2}$) giữ nguyên nghĩa trong **Lãi suất**.
>
> $$
> \begin{array}{|l|l|}
> \hline
> \textbf{Đại lượng} & \textbf{Ký hiệu}\\
> \hline
> \text{Giá giao ngay của tài sản tại thời điểm }t&S_t\\
> \hline
> \text{Giá tài sản tại ngày đáo hạn}&S_T\\
> \hline
> \text{Giá HĐTL tại thời điểm }t&F_t\\
> \hline
> \text{Giá thực hiện quyền chọn}&K\\
> \hline
> \text{Giá quyền chọn mua, bán hiện tại}&C_0,\ P_0\\
> \hline
> \text{Giá quyền chọn kiểu Mỹ, kiểu Âu}&C_A,\ C_E,\ P_A,\ P_E\\
> \hline
> \text{Phí Call, Put mỗi đơn vị tại lúc mở vị thế}&c,\ p\\
> \hline
> \text{Giá trị nội tại, giá trị thời gian quyền chọn}&IV,\ TV\\
> \hline
> \text{Thời gian đáo hạn}&T\\
> \hline
> \text{Cơ sở của HĐTL}&b_t=S_t-F_t\\
> \hline
> \text{Hệ số nhân hợp đồng}&M\\
> \hline
> \text{Số hợp đồng}&Q\\
> \hline
> \text{Ký quỹ ban đầu, duy trì}&m_0,\ m_{\mathrm{mt}}\\
> \hline
> \text{Vốn gốc danh nghĩa hoán đổi}&NP\\
> \hline
> \text{Lãi suất cố định, lãi suất thả nổi hoán đổi}&R_{\mathrm{fix}},\ R_{\mathrm{flt}}\\
> \hline
> \text{Lãi suất trần, sàn, lãi suất thị trường (Cap/Floor)}&R_{\mathrm{cap}},\ R_{\mathrm{floor}},\ R_{\mathrm{mkt}}\\
> \hline
> \text{Giá trị hoán đổi; trái phiếu cố định, thả nổi}&V_{\mathrm{swap}},\ B_{\mathrm{fix}},\ B_{\mathrm{flt}}\\
> \hline
> \text{Dòng tiền ròng kỳ hoán đổi; chênh lệch QSD}&CF_{\mathrm{net}},\ \mathrm{QSD}\ (\Delta_{\mathrm{fix}},\ \Delta_{\mathrm{flt}})\\
> \hline
> \text{Lực lãi suất, tỷ suất cổ tức liên tục}&\delta,\ q\\
> \hline
> \text{Chi phí nắm giữ ròng}&\kappa=\delta-q\\
> \hline
> \text{Độ biến động tài sản cơ sở}&\sigma\\
> \hline
> \text{Hệ số beta danh mục}&\beta\\
> \hline
> \text{Tỷ lệ đòn bẩy}&L\\
> \hline
> \text{Lãi lỗ ròng}&\Pi\\
> \hline
> \text{Hàm phân phối chuẩn tắc}&\Phi\\
> \hline
> \end{array}
> $$
>
> Quy ước:
> - $Q>0$ biểu thị vị thế mua và $Q<0$ biểu thị vị thế bán khi áp dụng công thức lãi lỗ HĐTL.
> - $K$ là giá thực hiện quyền chọn, phân biệt với giá HĐTL $F_t$.
> - $\delta$ là lực lãi suất; trong công thức Black–Scholes, sử dụng $\delta$ thay cho $r$ để thống nhất ký hiệu.
> - $C_0,P_0$ là giá quyền chọn tại thời điểm định giá; $c,p$ là phí thực tế tại thời điểm mở vị thế trong bài toán lãi lỗ.
> - Các ký hiệu biên độ/chênh lệch trong hoán đổi ($s_0, s_1, \Delta_{\mathrm{fix}}, \Delta_{\mathrm{flt}}, \mathrm{QSD}$) hiểu theo ngữ cảnh chuyển đổi lãi suất và lợi thế so sánh.
> - Các công thức lãi lỗ quyền chọn tại đáo hạn không điều chỉnh giá trị thời gian của phí ban đầu, trừ khi được yêu cầu.

# Thị trường Tương lai (Futures Market)

## Khái niệm, Phân loại và Cơ chế Giao dịch

> [!def] Hợp đồng Tương lai Tài chính (Financial Futures Contract)
> Hợp đồng Tương lai Tài chính (HĐTL) là thỏa thuận được chuẩn hóa để giao hoặc nhận một lượng tài sản tài chính xác định, tại một mức giá và vào một ngày xác định trong tương lai. Bên mua nắm **vị thế mua (Long)** và có nghĩa vụ nhận tài sản; bên bán nắm **vị thế bán (Short)** và có nghĩa vụ giao tài sản.
>
> **Toàn cảnh phân loại qua lăng kính 5W1H:**
> - **What (Tài sản cơ sở?):** Hai nhóm chính. HĐTL Lãi suất có tài sản cơ sở là chứng khoán nợ (tín phiếu Kho bạc, trái phiếu Kho bạc, Eurodollar CDs). HĐTL Chỉ số Cổ phiếu có tài sản cơ sở là một chỉ số cổ phiếu (ví dụ S&P 500). Ngoài ra còn có HĐTL Một cổ phiếu và HĐTL Tiền tệ.
> - **Where (Nơi giao dịch?):** Sàn giao dịch có tổ chức (CME Group, hình thành từ việc sáp nhập CBOT và CME, chịu giám sát của CFTC), hoặc thị trường phi tập trung (OTC) qua các trung gian tài chính.
> - **When (Thời hạn?):** Các tháng đáo hạn chuẩn của HĐTL Lãi suất là tháng 3, 6, 9 và 12. Giao dịch điện tử qua nền tảng Globex của CME Group diễn ra gần như 24/7.
> - **Why (Mục đích?):** Đầu cơ (Speculation) để kiếm lợi nhuận từ biến động giá kỳ vọng, và phòng ngừa rủi ro (Hedging) để giảm độ nhạy của danh mục trước biến động lãi suất hoặc giá cổ phiếu.
> - **How (Cơ chế vận hành?):** Giao dịch qua ký quỹ, đánh giá lại theo thị trường hằng ngày và bảo chứng thanh toán bởi Trung tâm Thanh toán Bù trừ.

> [!def] Sàn Giao dịch và Thị trường Phi tập trung (OTC)
> 1. **Sàn giao dịch (Futures Exchange):** Cung cấp thị trường có tổ chức cho các hợp đồng chuẩn hóa; sàn đóng vai trò thanh toán bù trừ và bảo chứng toàn bộ giao dịch.
> 2. **Thị trường phi tập trung (Over-the-Counter):** Các hợp đồng đặc thù được bán qua ngân hàng đầu tư và ngân hàng thương mại. Ưu điểm là hợp đồng được thiết kế riêng theo nhu cầu của các bên; nhược điểm là rủi ro tín dụng (rủi ro đối tác không thanh toán) cao hơn.

> [!def] Nhà Đầu cơ và Nhà Phòng ngừa Rủi ro
> 1. **Nhà đầu cơ (Speculator):** Mở vị thế để kiếm lợi nhuận từ thay đổi giá kỳ vọng. *Day trader* mở và đóng vị thế trong cùng một ngày; *position trader* giữ vị thế vài tuần hoặc vài tháng.
> 2. **Nhà phòng ngừa rủi ro (Hedger):** Mở vị thế để giảm thiểu rủi ro từ biến động lãi suất hoặc giá cổ phiếu trong tương lai. Ví dụ, một quỹ nắm giữ trái phiếu lo ngại lãi suất tăng sẽ bán HĐTL trái phiếu.
>
> Nhà đầu cơ cung cấp thanh khoản cho thị trường và thường là đối tác (counterparty) của nhà phòng ngừa rủi ro.

> [!def] Ký quỹ, Đánh giá lại theo Thị trường và Trung tâm Bù trừ
> 1. **Ký quỹ ban đầu (Initial Margin)** $m_0$: Khoản đặt cọc trước khi giao dịch, thường bằng 5% đến 18% giá trị hợp đồng.
> 2. **Đánh giá lại theo thị trường (Marked to Market):** Cuối mỗi phiên, tài khoản ký quỹ được cộng hoặc trừ khoản lãi lỗ phát sinh trong phiên của vị thế. Nếu số dư rơi xuống dưới mức ký quỹ duy trì $m_{\text{mt}}$, nhà đầu tư nhận **lệnh gọi ký quỹ (Margin Call)** yêu cầu nộp thêm tiền.
> 3. **Trung tâm Thanh toán Bù trừ (Clearinghouse):** Đứng giữa mọi giao dịch, là người mua của mọi người bán và là người bán của mọi người mua. Nhờ đó rủi ro tín dụng đối tác trên sàn được loại bỏ, và ký quỹ giảm rủi ro khách hàng vỡ nợ.

> [!def] Đóng Vị thế (Closing Out)
> Hầu hết nhà đầu cơ không chờ đến ngày đáo hạn để giao hoặc nhận tài sản. Họ đóng vị thế bằng giao dịch ngược chiều với một HĐTL giống hệt: đang ở vị thế mua thì bán một HĐTL, đang ở vị thế bán thì mua một HĐTL. Lãi lỗ của nhà đầu cơ bằng chênh lệch giữa giá bán và giá mua HĐTL.

> [!def] HĐTL Chỉ số Cổ phiếu (Stock Index Futures)
> HĐTL Chỉ số Cổ phiếu là thỏa thuận mua hoặc bán một chỉ số cổ phiếu tại một mức giá và ngày xác định. Giá trị hợp đồng bằng hệ số nhân $M$ nhân với điểm chỉ số:
> - HĐTL S&P 500: $M = 250$ USD/điểm. Với chỉ số $1600$ điểm, giá trị hợp đồng là $250 \times 1600 = 400{,}000$ USD.
> - HĐTL Mini S&P 500: $M = 50$ USD/điểm. Với chỉ số $1600$ điểm, giá trị hợp đồng là $50 \times 1600 = 80{,}000$ USD.
>
> Việc thanh toán không giao nhận $500$ cổ phiếu thực tế mà thực hiện hoàn toàn bằng **tiền mặt (Cash Settlement)** vào ngày đáo hạn.

> [!def] HĐTL Một cổ phiếu và HĐTL Tiền tệ
> 1. **HĐTL Một cổ phiếu (Single Stock Futures - SSF):** Thỏa thuận mua hoặc bán một số lượng cổ phiếu xác định (thường $100$ cổ phiếu) của một công ty cụ thể vào một ngày trong tương lai. SSF có thể giao dịch ký quỹ (ví dụ chỉ cần $20\%$ giá trị hợp đồng). So với bán khống cổ phiếu, bán SSF dễ hơn vì không cần vay mượn cổ phiếu.
> 2. **HĐTL Tiền tệ (Currency Futures):** Thỏa thuận chuẩn hóa để mua hoặc bán một lượng ngoại tệ xác định tại một tỷ giá xác định, dùng để phòng ngừa rủi ro tỷ giá (công ty xuất nhập khẩu) hoặc đầu cơ biến động tỷ giá.
>
> Toàn cầu hóa thị trường HĐTL thể hiện ở việc định chế nước ngoài tham gia thị trường HĐTL Hoa Kỳ (ví dụ để phòng ngừa danh mục T-bond của họ), và nhà đầu tư Hoa Kỳ dùng HĐTL Chỉ số Cổ phiếu nước ngoài để đầu cơ hoặc phòng ngừa rủi ro tại các thị trường khác.

## Lãi lỗ, Đòn bẩy và Hội tụ Giá

> [!thm] Lãi lỗ Vị thế Tương lai và Dòng Ký quỹ Biến đổi
> Xét vị thế $Q$ hợp đồng (hệ số nhân $M$) mở ở giá $F_0$ và đóng ở giá $F_n$ sau $n$ phiên đánh giá lại theo thị trường.
> 1. Lãi lỗ của vị thế là:
>
> $$
> \Pi = Q \cdot M \cdot (F_n - F_0)
> $$
>
> và bằng tổng các khoản ký quỹ biến đổi hằng ngày $V_k = Q M (F_k - F_{k-1})$, $k = 1, \dots, n$.
> 2. Lãi lỗ của vị thế mua $Q > 0$ và vị thế bán $-Q$ cùng số hợp đồng luôn cùng độ lớn, ngược dấu, nên thị trường tương lai là một trò chơi tổng bằng không (không tính chi phí giao dịch).
> 3. Tại ngày đáo hạn $T$, giá hợp đồng hội tụ về giá giao ngay: $F_T = S_T$.

> [!prf]
> 1. Tổng các khoản ký quỹ biến đổi là một tổng thu gọn (telescoping):
>
> $$
> \sum_{k=1}^n V_k = Q M \sum_{k=1}^n (F_k - F_{k-1}) = Q M \left[ (F_1 - F_0) + (F_2 - F_1) + \dots + (F_n - F_{n-1}) \right] = Q M (F_n - F_0)
> $$
>
> 2. Trung tâm bù trừ là đối tác của cả hai bên, mỗi bên có cùng số hợp đồng nhưng ngược chiều, nên lãi lỗ của vị thế mua là $Q M (F_n - F_0)$ và của vị thế bán là $(-Q) M (F_n - F_0)$. Tổng hai khoản này bằng $0$.
> 3. Tại $T$ hợp đồng giao tài sản cơ sở. Nếu $F_T > S_T$: bán hợp đồng ở giá $F_T$ (lãi $0$ khi mở tại thời điểm $T$), mua tài sản ở giá $S_T$ và giao ngay, thu về $F_T - S_T > 0$ không rủi ro, trái với **Nguyên lý Không kinh doanh Chênh lệch giá**. Nếu $F_T < S_T$: mua hợp đồng ở giá $F_T$, nhận tài sản và bán ra giá $S_T$, thu về $S_T - F_T > 0$, cũng mâu thuẫn. Vậy $F_T = S_T$ (khi bỏ qua chi phí giao dịch).

> [!thm] Đòn bẩy và Tỷ suất Sinh lời trên Ký quỹ
> Xét vị thế mua $Q > 0$ hợp đồng với ký quỹ ban đầu $m_0$ (cho toàn vị thế). Định nghĩa tỷ lệ đòn bẩy $L = \frac{Q M F_0}{m_0}$ (giá trị danh nghĩa chia cho vốn ký quỹ). Khi đó tỷ suất sinh lời trên ký quỹ là:
>
> $$
> R_m = \frac{\Pi}{m_0} = L \cdot \frac{F_n - F_0}{F_0}
> $$
>
> Vị thế bị lỗ vượt toàn bộ ký quỹ ($R_m < -1$) khi và chỉ khi giá giảm quá $\frac{1}{L}$ so với giá mở, tức $\frac{F_0 - F_n}{F_0} > \frac{1}{L}$. Với vị thế bán, thay $\frac{F_n - F_0}{F_0}$ bằng $\frac{F_0 - F_n}{F_0}$.

> [!prf]
> Theo định nghĩa, $R_m = \frac{\Pi}{m_0}$ với $\Pi = Q M (F_n - F_0)$ theo **Lãi lỗ Vị thế Tương lai và Dòng Ký quỹ Biến đổi**. Nhân và chia cho $F_0 > 0$:
>
> $$
> R_m = \frac{Q M F_0}{m_0} \cdot \frac{F_n - F_0}{F_0} = L \cdot \frac{F_n - F_0}{F_0}
> $$
>
> Điều kiện $R_m < -1$ tương đương $L \cdot \frac{F_n - F_0}{F_0} < -1$, chia cho $L > 0$ và đổi dấu, ta được $\frac{F_0 - F_n}{F_0} > \frac{1}{L}$. Với vị thế bán, $Q < 0$, nên $\Pi = |Q| M (F_0 - F_n)$ và lập luận giữ nguyên với $F_0 - F_n$ thay cho $F_n - F_0$. Đòn bẩy $L$ khuếch đại đồng thời lãi và lỗ theo cùng một hệ số.

## Định giá HĐTL Lãi suất

> [!def] Niêm yết HĐTL Lãi suất
> Theo quy ước của bài giảng, HĐTL Tín phiếu có giá niêm yết $F$ (tính theo phần trăm mệnh giá) gắn với lãi suất $y$ (tính theo phần trăm) qua:
>
> $$
> F = 100 - y
> $$
>
> Giá trị hợp đồng với mệnh giá danh nghĩa $N$ là $\frac{F}{100} N$, và lãi lỗ khi giá đổi từ $F_0$ sang $F_1$ là $\Pi = Q \cdot N \cdot \frac{F_1 - F_0}{100}$ (với $Q$ hợp đồng, mỗi hợp đồng mệnh giá $N$). Ví dụ: giá $94.00$ ứng với lãi suất $6\%$; giá $94.90$ ứng với $5{,}1\%$; giá $92.50$ ứng với $7{,}5\%$. Với HĐTL Trái phiếu Kho bạc, giá được niêm yết theo phần trăm mệnh giá dạng $\text{a-b}$, nghĩa là $a + \frac{b}{32}$ (ví dụ $98\text{-}16 = 98{,}5$).

> [!prp] Chiều Biến động Ngược giữa Giá HĐTL Lãi suất và Lãi suất
> 1. Theo quy ước niêm yết, $\Delta F = -\Delta y$: lãi suất tăng thì giá HĐTL giảm và ngược lại.
> 2. Với HĐTL trái phiếu, giá hợp đồng phản ánh giá kỳ vọng của trái phiếu tại ngày đáo hạn hợp đồng, nên $\frac{\Delta F}{F} \approx -DUR_F^* \cdot \Delta i$.
> 3. Chuỗi suy luận kinh tế: kỳ vọng tăng trưởng hoặc lạm phát tăng $\Rightarrow$ lãi suất kỳ vọng tăng $\Rightarrow$ giá trái phiếu giảm $\Rightarrow$ giá HĐTL giảm; kỳ vọng suy thoái cho chiều ngược lại.

> [!prf]
> 1. Từ $F = 100 - y$, hiệu hai trạng thái $F_1 - F_0 = (100 - y_1) - (100 - y_0) = -(y_1 - y_0)$.
> 2. Theo **Vi phân xấp xỉ biến động giá trị tài sản** áp dụng cho giá trị của công cụ cơ sở với thời lượng hiệu chỉnh $DUR_F^*$, ta có $\Delta F \approx -F \cdot DUR_F^* \cdot \Delta i$; chia hai vế cho $F$.
> 3. Theo **Đồng nhất thức Fisher và Méo mó hệ thống do Thuế**, $1 + i = (1 + i_r)(1 + \pi^e)$ nên lạm phát kỳ vọng $\pi^e$ tăng (với $i_r$ không đổi) làm lãi suất danh nghĩa $i$ tăng; kết hợp với bước 2 ta được chiều biến động nêu trên.

> [!rem] Giá Futures và Giá Forward
> HĐTL (Futures) và hợp đồng kỳ hạn (Forward) đều xác lập giá giao dịch tài sản tại một thời điểm tương lai, nhưng khác nhau về cơ chế thanh toán:
>
> - **Forward:** Thông thường thanh toán một lần tại ngày đáo hạn.
> - **Futures:** Được đánh giá lại theo thị trường và thanh toán lãi lỗ hằng ngày.
>
> Khi lãi suất phi rủi ro xác định trước và không đổi, giá Futures và Forward có cùng tài sản cơ sở, ngày đáo hạn và điều kiện giao nhận có thể được xem là bằng nhau trong mô hình thị trường lý tưởng.
>
> Vì vậy, các công thức **Giá Kỳ hạn theo Chi phí Nắm giữ (Cost of Carry)** được áp dụng cho HĐTL dưới giả thiết này.
>
> Khi lãi suất biến động ngẫu nhiên, giá Futures và Forward có thể khác nhau do tác động của cơ chế thanh toán hằng ngày và mối liên hệ giữa biến động giá tài sản với lãi suất.

> [!prp] Giá Kỳ hạn của Trái phiếu Coupon và Lãi suất Kỳ hạn Ngầm định
> 1. Với tài sản cơ sở là trái phiếu hiện giá $S_0$ trả các khoản coupon $C_k$ tại các thời điểm $t_k \le T$, giá HĐTL (coi như giá kỳ hạn) là:
>
> $$
> F_0 = \frac{S_0 - \sum_k C_k \, v(t_k)}{v(T)}
> $$
>
> 2. Với tài sản cơ sở là trái phiếu zero-coupon đáo hạn $T_2$ và hợp đồng giao tại $T_1 < T_2$, giá hợp đồng (theo phần trăm mệnh giá một đơn vị) xác định lãi suất kỳ hạn ngầm định $f_{T_1,T_2}$ qua $F_0 = (1 + f_{T_1,T_2})^{-(T_2 - T_1)}$.

> [!prf]
> 1. Đây là trường hợp riêng của **Giá Kỳ hạn theo Chi phí Nắm giữ (Cost of Carry)** với thu nhập $I_k = C_k$: vay $S_0$ mua trái phiếu, dùng coupon trả nợ, nợ ròng tích lũy đến $T$ là $\frac{S_0}{v(T)} - \sum_k C_k \frac{v(t_k)}{v(T)}$, và giá HĐTL phải bằng đúng khoản này, nếu không có chênh lệch giá không rủi ro.
> 2. Đây là trường hợp suy biến thứ hai của **Quan hệ giữa Giá Kỳ hạn và Giá Giao ngay**: $F_0 = \frac{v(T_2)}{v(T_1)} = (1 + f_{T_1,T_2})^{-(T_2 - T_1)}$. Giải $f_{T_1,T_2} = F_0^{-1/(T_2 - T_1)} - 1$, nhất quán với **Lãi suất Giao ngay và Lãi suất Kỳ hạn**.

## Định giá HĐTL Chỉ số Cổ phiếu

> [!thm] Giá HĐTL Chỉ số theo Chi phí Nắm giữ
> Cho chỉ số cổ phiếu có giá trị giao ngay $S_0$ và tỷ suất cổ tức liên tục $q$ (cổ tức được tái đầu tư vào chỉ số), lực lãi suất tài trợ phẳng $\delta$, và hợp đồng đáo hạn sau $T$ năm. Giá HĐTL hợp lý là:
>
> $$
> F_0 = S_0 \, e^{(\delta - q) T}
> $$
>
> Đại lượng $\kappa=\delta-q$ là **chi phí nắm giữ ròng** (chi phí tài trợ trừ tỷ suất cổ tức).

> [!prf]
> Đây là dạng 3 của **Giá Kỳ hạn theo Chi phí Nắm giữ (Cost of Carry)**, được dựng lại như sau.
>
> Bước 1: Một đơn vị chỉ số tái đầu tư cổ tức liên tục tăng thành $e^{qT}$ đơn vị sau $T$ năm. Do đó mua $e^{-qT}$ đơn vị hôm nay, với chi phí $S_0 e^{-qT}$, sẽ cho đúng $1$ đơn vị chỉ số (trị giá $S_T$) tại $T$.
>
> Bước 2: Tài trợ bằng khoản vay $S_0 e^{-qT}$ ở lực lãi suất $\delta$. Khoản nợ tại $T$ là $S_0 e^{-qT} e^{\delta T} = S_0 e^{(\delta - q)T}$.
>
> Bước 3: Phương án này và việc mua HĐTL (chỉ nhận $1$ đơn vị chỉ số tại $T$ với giá $F_0$) cho cùng kết quả: sở hữu $1$ đơn vị chỉ số tại $T$. Chi phí phương án thứ nhất là nợ $S_0 e^{(\delta - q)T}$, chi phí phương án thứ hai là $F_0$. Theo **Nguyên lý Không kinh doanh Chênh lệch giá**, hai chi phí phải bằng nhau, nên $F_0 = S_0 e^{(\delta - q)T}$.

> [!rem] Chiều của Chênh lệch giá HĐTL và Giá Chỉ số
> Từ $\frac{F_0}{S_0}=e^{\kappa T}$ với $\kappa=\delta-q$:
>
> - Nếu $\kappa>0$ thì $F_0>S_0$.
> - Nếu $\kappa=0$ thì $F_0=S_0$.
> - Nếu $\kappa<0$ thì $F_0<S_0$.
>
> Chẳng hạn, khi chi phí tài trợ là $2\%$ và tỷ suất cổ tức là $3\%$, ta có $\kappa=-1\%$, nên giá HĐTL thấp hơn giá giao ngay theo **Giá HĐTL Chỉ số theo Chi phí Nắm giữ**.

> [!prp] Kinh doanh Chênh lệch giá Chỉ số (Index Arbitrage)
> Gọi $F^m$ là giá HĐTL trên thị trường và $F^* = S_0 e^{(\delta - q)T}$ là giá hợp lý. Với mỗi đơn vị chỉ số:
> 1. Nếu $F^m > F^*$: **bán HĐTL**, đồng thời mua toàn bộ cổ phiếu cấu thành chỉ số bằng vốn vay. Lợi nhuận không rủi ro tại $T$ là $F^m - F^*$.
> 2. Nếu $F^m < F^*$: **mua HĐTL**, đồng thời bán khống toàn bộ cổ phiếu và gửi số tiền thu về. Lợi nhuận không rủi ro tại $T$ là $F^* - F^m$.
>
> Khi có chi phí giao dịch tổng cộng $k$ trên mỗi đơn vị chỉ số, chênh lệch giá chỉ khả thi khi $|F^m - F^*| > k$. Việc thực hiện đồng thời cả rổ cổ phiếu bằng lệnh máy tính còn gọi là giao dịch theo chương trình (Program Trading).

> [!prf]
> Xét trường hợp 1. Dòng tiền tại $t = 0$: bán HĐTL không phát sinh dòng tiền (chỉ ký quỹ); mua $e^{-qT}$ đơn vị chỉ số tốn $S_0 e^{-qT}$ và vay đúng số đó, tổng dòng tiền ròng bằng $0$. Dòng tiền tại $T$:
>
> $$
> \begin{array}{|l|c|}
> \hline
> \textbf{Khoản mục} & \textbf{Giá trị tại } T \\
> \hline
> \text{Danh mục cổ phiếu (1 đơn vị, đã tái đầu tư cổ tức)} & S_T \\
> \hline
> \text{Lãi lỗ vị thế bán HĐTL} & F^m - S_T \\
> \hline
> \text{Trả nợ vay} & -S_0 e^{(\delta - q)T} = -F^* \\
> \hline
> \textbf{Tổng} & F^m - F^* \\
> \hline
> \end{array}
> $$
>
> Với $F^m > F^*$, đây là lợi nhuận chắc chắn dương với vốn ban đầu bằng $0$, và việc nhiều người cùng thực hiện kéo $F^m$ giảm về $F^*$. Trường hợp 2 đối xứng: bán khống $e^{-qT}$ đơn vị chỉ số thu $S_0 e^{-qT}$ và đem gửi, khoản gửi tích lũy thành $S_0 e^{(\delta - q)T} = F^*$ tại $T$. Bên bán khống phải hoàn trả $1$ đơn vị chỉ số (gồm cổ tức đã phải bù), được lấy từ việc nhận chỉ số theo HĐTL với giá $F^m$. Tổng tại $T$ là $F^* - F^m > 0$.

## Phòng ngừa Rủi ro bằng HĐTL

> [!thm] Giá Hiệu dụng của Phòng ngừa và Rủi ro Cơ sở
> Cho một thời điểm kết thúc phòng ngừa $t_1$ và cơ sở $b_{1} = S_{1} - F_{1}$.
> 1. **Phòng ngừa ngắn (Short Hedge):** Nhà đầu tư sở hữu tài sản, bán tài sản tại $t_1$ ở giá $S_1$ và đã bán HĐTL ở giá $F_0$, đóng vị thế ở giá $F_1$. Giá bán hiệu dụng là:
>
> $$
> S_1 + (F_0 - F_1) = F_0 + b_1
> $$
>
> 2. **Phòng ngừa dài (Long Hedge):** Nhà đầu tư dự định mua tài sản tại $t_1$ ở giá $S_1$ và đã mua HĐTL ở giá $F_0$, đóng vị thế ở giá $F_1$. Giá mua hiệu dụng là:
>
> $$
> S_1 - (F_1 - F_0) = F_0 + b_1
> $$
>
> Như vậy giá hiệu dụng bị khóa tại $F_0$ cộng cơ sở $b_1$; phần bất định duy nhất là **rủi ro cơ sở** $b_1$. Nếu kết thúc phòng ngừa đúng ngày đáo hạn thì $b_1 = 0$ (theo **Lãi lỗ Vị thế Tương lai và Dòng Ký quỹ Biến đổi**) và giá hiệu dụng bằng đúng $F_0$.

> [!prf]
> 1. Vị thế bán HĐTL mở ở $F_0$, đóng ở $F_1$ có lãi lỗ $F_0 - F_1$ trên mỗi đơn vị. Cộng với số tiền bán tài sản $S_1$: $S_1 + F_0 - F_1 = F_0 + (S_1 - F_1) = F_0 + b_1$.
> 2. Vị thế mua HĐTL mở ở $F_0$, đóng ở $F_1$ có lãi lỗ $F_1 - F_0$. Chi phí mua tài sản $S_1$ được bù bởi khoản lãi này, nên chi phí ròng $S_1 - (F_1 - F_0) = F_0 + b_1$.
> 3. Với $h = 1$ trong **Vị thế Phòng ngừa và Hệ số Phòng ngừa**, $\Delta V_H = \Delta S - \Delta F = \Delta b$ nên phương sai còn lại chính là phương sai của biến động cơ sở.

> [!thm] Số HĐTL Chỉ số cần cho Phòng ngừa
> Cho danh mục cổ phiếu giá trị $V$ có hệ số beta $\beta$ so với chỉ số, và giả sử biến động tương đối của giá HĐTL bằng biến động tỷ suất sinh lời $r_I$ của chỉ số. Số HĐTL cần **bán** để cực tiểu hóa phương sai của vị thế phòng ngừa là:
>
> $$
> N^* = \frac{\beta \, V}{M \, F_0}
> $$
>
> Phần phương sai còn lại là rủi ro đặc thù của danh mục (không giải thích bởi chỉ số).

> [!prf]
> Mô hình thị trường: $\Delta V = \beta V r_I + \varepsilon$, trong đó $\varepsilon$ là phần đặc thù, không tương quan với $r_I$ và có kỳ vọng $0$. Một HĐTL có biến động giá trị $M \Delta F = M F_0 r_I$.
>
> Vị thế phòng ngừa bán $N$ hợp đồng có $\Delta V_H = \Delta V - N \cdot M \Delta F$. Áp dụng **Hệ số Phòng ngừa Phương sai Cực tiểu** với công cụ phòng ngừa có biến động $M \Delta F$:
>
> $$
> N^* = \frac{\mathrm{Cov}(\Delta V, M \Delta F)}{\mathrm{Var}(M \Delta F)} = \frac{\beta V \cdot M F_0 \, \sigma_I^2}{(M F_0)^2 \sigma_I^2} = \frac{\beta V}{M F_0}
> $$
>
> vì $\mathrm{Cov}(\varepsilon, r_I) = 0$, và $\sigma_I^2 = \mathrm{Var}(r_I)$. Thay lại, $\Delta V_H = \varepsilon$, nên phương sai còn lại là $\mathrm{Var}(\varepsilon)$.

> [!prp] Điều chỉnh Beta Danh mục bằng HĐTL (Dynamic Asset Allocation)
> Để đưa beta của danh mục giá trị $V$ từ $\beta$ sang $\beta^*$ mà không mua bán cổ phiếu cơ sở, cần mở thêm $N$ hợp đồng, với:
>
> $$
> N = \frac{(\beta^* - \beta) V}{M \, F_0}
> $$
>
> ($N > 0$: mua; $N < 0$: bán). Trường hợp $\beta^* = 0$ cho $N = -\frac{\beta V}{M F_0}$, trùng với **Số HĐTL Chỉ số cần cho Phòng ngừa**. Cách này tiết kiệm chi phí giao dịch so với bán và mua lại danh mục.

> [!prf]
> Vị thế $N$ hợp đồng có biến động giá trị $N M \Delta F = N M F_0 r_I$. Danh mục kết hợp biến động $\beta V r_I + N M F_0 r_I = (\beta V + N M F_0) r_I$. Beta của tổng thể (trên giá trị $V$) bằng $\beta^*$ khi và chỉ khi $\beta V + N M F_0 = \beta^* V$, suy ra $N = \frac{(\beta^* - \beta) V}{M F_0}$. Với $\beta^* = 0$ ta có kết quả phòng ngừa hoàn toàn.

> [!prp] Đánh đổi của Phòng ngừa
> Giả sử HĐTL được định giá hợp lý sao cho $E[\Delta F] = 0$. Với hệ số phòng ngừa $h^*$ theo **Hệ số Phòng ngừa Phương sai Cực tiểu**:
> 1. Kỳ vọng không đổi: $E[\Delta V_H] = E[\Delta S]$.
> 2. Phương sai giảm từ $\sigma_S^2$ xuống $\sigma_S^2 (1 - \rho^2)$.
> 3. Khi $|\rho|=1$, phương sai của biến động vị thế sau phòng ngừa bằng $0$, tức:
>
> $$
> \Delta V_H=E[\Delta V_H]\quad\text{hầu chắc chắn}.
> $$
>
> Như vậy, phòng ngừa hoàn hảo loại bỏ biến động ngẫu nhiên của giá trị danh mục, nhưng không nhất thiết làm biến động ròng bằng $0$.

> [!prf]
> 1. $E[\Delta V_H] = E[\Delta S] - h^* E[\Delta F] = E[\Delta S]$ vì $E[\Delta F] = 0$.
> 2. Là kết quả của **Hệ số Phòng ngừa Phương sai Cực tiểu**: $\min_h \mathrm{Var}(\Delta V_H) = \sigma_S^2 (1 - \rho^2)$.
> 3. Nếu $\rho = 1$ thì $\Delta S = a + \lambda \Delta F$ với $\lambda = \frac{\sigma_S}{\sigma_F} = h^*$ và hằng số $a = E[\Delta S]$. Khi đó $\Delta V_H = \Delta S - h^* \Delta F = a$ cố định, bất kể chiều của thị trường. Ví dụ lãi suất giảm ngoài dự đoán: trái phiếu lãi, vị thế bán HĐTL lỗ đúng bù khoản lãi đó.

> [!prp] Phòng ngừa Chéo (Cross-Hedging) và Rủi ro Thuần
> 1. Phòng ngừa chéo dùng HĐTL của một công cụ (ví dụ T-bond) để phòng ngừa cho công cụ khác (ví dụ trái phiếu doanh nghiệp). Hiệu quả phòng ngừa bằng $\rho^2$ theo **Hệ số Phòng ngừa Phương sai Cực tiểu**, nên cần tương quan cao giữa giá hai công cụ, và rủi ro cơ sở khiến phòng ngừa hiếm khi hoàn hảo.
> 2. Một định chế có cả tài sản và nợ nhạy cảm với lãi suất chỉ cần phòng ngừa phần chênh lệch ròng. Ở mức xấp xỉ bậc nhất cùng tỷ suất chiết khấu, biến động giá trị ròng theo **Độ nhạy Giá trị Ròng theo Khe hở Thời lượng** là $\Delta E \approx -V_A \frac{DUR_{\text{gap}}}{1+i} \Delta i$, nên khối lượng phòng ngừa phải tính trên $E$ chứ không phải trên toàn bộ $V_A$.

> [!prf]
> 1. Từ **Hệ số Phòng ngừa Phương sai Cực tiểu**, phương sai còn lại là $\sigma_S^2 (1 - \rho^2)$ và hiệu quả là $\rho^2$, chỉ bằng $1$ khi $|\rho| = 1$.
> 2. Phòng ngừa cho tài sản ròng $E = V_A - V_L$ có biến động $\Delta E$ như trên; áp dụng **Điều kiện Trung hòa Thời lượng** cho $\Delta E$ thay vì $\Delta V_A$ cho ta số hợp đồng cần bán $N = \frac{V_A \cdot DUR_{\text{gap}}/(1+i)}{V_F \cdot DUR_F^*}$.

## Các Loại Rủi ro khi Giao dịch HĐTL

> [!def] Phân loại Rủi ro Giao dịch HĐTL
> 1. **Rủi ro thị trường (Market Risk):** Giá trị HĐTL biến động theo điều kiện thị trường; đây là rủi ro chính của nhà đầu cơ.
> 2. **Rủi ro cơ sở (Basis Risk):** Vị thế được phòng ngừa (ví dụ trái phiếu doanh nghiệp) không di chuyển song song hoàn toàn với công cụ phòng ngừa (ví dụ HĐTL T-bond); đây là rủi ro chính của nhà phòng ngừa, được định lượng qua **Giá Hiệu dụng của Phòng ngừa và Rủi ro Cơ sở**.
> 3. **Rủi ro thanh khoản (Liquidity Risk):** Không thể đóng vị thế (không có người mua hoặc bán) hoặc phải chấp nhận giá rất bất lợi.
> 4. **Rủi ro tín dụng (Credit Risk):** Đối tác vỡ nợ và không thực hiện hợp đồng. Rất thấp trên sàn nhờ Trung tâm Thanh toán Bù trừ, rất cao trên thị trường OTC.
> 5. **Rủi ro trả trước (Prepayment Risk):** Tài sản được phòng ngừa (ví dụ khoản vay thế chấp) bị trả nợ sớm hơn dự kiến. Ví dụ: ngân hàng bán HĐTL để phòng ngừa lãi suất tăng, nhưng lãi suất lại giảm và khách hàng trả nợ sớm; ngân hàng vừa mất tài sản vừa lỗ HĐTL.
> 6. **Rủi ro vận hành (Operational Risk):** Thua lỗ do quản lý yếu kém, kiểm soát nội bộ không đầy đủ hoặc gian lận (ví dụ vụ sụp đổ MF Global năm 2011).
> 7. **Rủi ro hệ thống (Systemic Risk):** Quan hệ chằng chịt giữa các định chế khiến sự vỡ nợ của một bên lan truyền sang các bên khác (hiệu ứng domino), lớn nhất ở thị trường OTC không có trung tâm bù trừ. Sau khủng hoảng 2008, Đạo luật Cải cách Tài chính 2010 thành lập Hội đồng Giám sát Ổn định Tài chính để giám sát loại rủi ro này.

## Các Dạng Bài Tập Tiêu Biểu Thị trường Tương lai

> [!obs] Dạng: Đầu cơ bằng HĐTL Lãi suất và Đòn bẩy
> Nhà đầu cơ kỳ vọng lãi suất giảm thì mua HĐTL (vị thế mua); kỳ vọng lãi suất tăng thì bán HĐTL (vị thế bán). Theo **Chiều Biến động Ngược giữa Giá HĐTL Lãi suất và Lãi suất**, lãi suất giảm làm giá HĐTL tăng. Lãi lỗ tính bằng $\Pi = Q \cdot N \cdot \frac{F_1 - F_0}{100}$ theo **Niêm yết HĐTL Lãi suất**, và tỷ suất trên ký quỹ theo **Đòn bẩy và Tỷ suất Sinh lời trên Ký quỹ**.

> [!exm] Dạng: Đầu cơ bằng HĐTL Lãi suất và Đòn bẩy
> Jim mua một HĐTL T-bill mệnh giá $1$ triệu USD vào tháng 2 ở giá $94.00$ (lãi suất $6\%$), với ký quỹ ban đầu $10{,}000$ USD.
>
> Kịch bản 1: Đến tháng 3, lãi suất giảm còn $5{,}1\%$, giá tăng lên $94.90$.
>
> $$
> \Pi = 1{,}000{,}000 \times \frac{94{,}90 - 94{,}00}{100} = 9{,}000 \text{ USD}, \qquad R_m = \frac{9{,}000}{10{,}000} = 90\%
> $$
>
> Kịch bản 2: Lãi suất tăng lên $7{,}5\%$, giá giảm còn $92.50$.
>
> $$
> \Pi = 1{,}000{,}000 \times \frac{92{,}50 - 94{,}00}{100} = -15{,}000 \text{ USD}, \qquad R_m = \frac{-15{,}000}{10{,}000} = -150\%
> $$
>
> Khoản lỗ vượt ký quỹ $5{,}000$ USD nên Jim phải nộp thêm tiền. Nếu Jim bán HĐTL ở giá $94.00$ thay vì mua, kịch bản 2 cho lãi $15{,}000$ USD và kịch bản 1 cho lỗ $9{,}000$ USD. Đòn bẩy khuếch đại cả lãi và lỗ.

> [!obs] Dạng: Đầu cơ bằng HĐTL Chỉ số Cổ phiếu
> Kỳ vọng thị trường tăng thì mua HĐTL; kỳ vọng thị trường giảm thì bán HĐTL. Lãi lỗ được tính theo **Lãi lỗ Vị thế Tương lai và Dòng Ký quỹ Biến đổi** với $M = 250$ cho HĐTL S&P 500, và thanh toán bằng tiền mặt tại đáo hạn.

> [!exm] Dạng: Đầu cơ bằng HĐTL Chỉ số Cổ phiếu
> Nhà đầu cơ mua $1$ HĐTL S&P 500 khi chỉ số ở mức $1500$ (giá trị hợp đồng $250 \times 1500 = 375{,}000$ USD). Vào ngày đáo hạn chỉ số là $1600$.
>
> $$
> \Pi = 1 \times 250 \times (1600 - 1500) = 25{,}000 \text{ USD}
> $$
>
> Nếu thay vào đó nhà đầu cơ kỳ vọng giảm và bán $1$ HĐTL ở $1500$, chỉ số giảm xuống $1400$ tại đáo hạn thì:
>
> $$
> \Pi = (-1) \times 250 \times (1400 - 1500) = 25{,}000 \text{ USD}
> $$

> [!obs] Dạng: Giá HĐTL Chỉ số theo Chi phí Nắm giữ và Chênh lệch giá
> Tính giá hợp lý $F^*$ theo **Giá HĐTL Chỉ số theo Chi phí Nắm giữ**, rồi so sánh với giá thị trường $F^m$. Hướng chênh lệch giá được xác định theo **Kinh doanh Chênh lệch giá Chỉ số (Index Arbitrage)**.

> [!exm] Dạng: Giá HĐTL Chỉ số theo Chi phí Nắm giữ và Chênh lệch giá
> Chỉ số S&P 500 ở mức $1600$ điểm, chi phí tài trợ $\delta = 2\%$/năm, tỷ suất cổ tức $q = 3\%$/năm, hợp đồng đáo hạn sau $T = 1$ năm (giả định của ví dụ). Tính giá hợp lý và đánh giá cơ hội chênh lệch giá nếu giá thị trường là $1590$.
>
> Giải pháp:
>
> $$
> F^* = 1600 \, e^{(0{,}02 - 0{,}03) \times 1} = 1600 \, e^{-0{,}01} \approx 1584{,}08
> $$
>
> Vì $\kappa = -1\% < 0$ nên $F^* < S_0$ theo **Chiều của Chênh lệch giá HĐTL và Giá Chỉ số**. Giá thị trường $F^m = 1590 > F^*$ nên bán HĐTL và mua rổ cổ phiếu bằng vốn vay. Lợi nhuận không rủi ro mỗi đơn vị chỉ số là $1590 - 1584{,}08 = 5{,}92$ điểm, tức mỗi hợp đồng S&P 500:
>
> $$
> 250 \times 5{,}92 \approx 1{,}480 \text{ USD}
> $$

> [!obs] Dạng: Short Hedge cho Danh mục Trái phiếu
> Nhà đầu tư nắm giữ trái phiếu và lo ngại lãi suất tăng thì **bán** HĐTL trái phiếu. Số hợp đồng cần bán xấp xỉ giá trị danh mục chia cho mệnh giá mỗi hợp đồng khi độ nhạy tương đương. Theo **Giá Hiệu dụng của Phòng ngừa và Rủi ro Cơ sở**, giá bán hiệu dụng là $F_0 + b_1$.

> [!exm] Dạng: Short Hedge cho Danh mục Trái phiếu
> Công ty Bảo hiểm Charlotte có $5$ triệu USD T-bond, dự định bán sau $6$ tháng và lo ngại lãi suất tăng. Họ bán $\frac{5{,}000{,}000}{100{,}000} = 50$ HĐTL T-bond (mỗi hợp đồng $100{,}000$ USD) ở giá $98\text{-}16 = 98{,}5\%$ mệnh giá. Lãi suất tăng, giá HĐTL giảm còn $94\text{-}16 = 94{,}5\%$ và Charlotte mua lại $50$ hợp đồng để đóng vị thế.
>
> Lãi mỗi hợp đồng: $98{,}500 - 94{,}500 = 4{,}000$ USD. Tổng lãi HĐTL:
>
> $$
> 4{,}000 \times 50 = 200{,}000 \text{ USD}
> $$
>
> Khoản lãi này bù cho khoản lỗ do giá T-bond giảm. Nếu cơ sở bằng $0$ (giá trái phiếu giảm đúng bằng giá HĐTL, về $94{,}5\%$), giá trị trái phiếu là $4{,}725{,}000$ USD, cộng lãi HĐTL ta được $4{,}725{,}000 + 200{,}000 = 4{,}925{,}000 = 98{,}5\% \times 5{,}000{,}000$ USD, đúng bằng giá khóa $F_0$.
>
> Ngược lại, nếu lãi suất giảm, danh mục lãi nhưng HĐTL lỗ tương ứng nên xóa bỏ lợi nhuận, theo **Đánh đổi của Phòng ngừa**.

> [!obs] Dạng: Phòng ngừa Danh mục Cổ phiếu bằng HĐTL Chỉ số
> Số HĐTL cần bán là $N^* = \frac{\beta V}{M F_0}$ theo **Số HĐTL Chỉ số cần cho Phòng ngừa**. Tính lãi lỗ của danh mục và của HĐTL tại cùng mức biến động chỉ số.

> [!exm] Dạng: Phòng ngừa Danh mục Cổ phiếu bằng HĐTL Chỉ số
> Quản lý quỹ có danh mục trị giá $400{,}000$ USD (giả sử $\beta = 1$). HĐTL S&P 500 đang ở $1600$ điểm, giá trị hợp đồng $250 \times 1600 = 400{,}000$ USD.
>
> $$
> N^* = \frac{1 \times 400{,}000}{250 \times 1600} = 1
> $$
>
> Thị trường giảm $5\%$: danh mục giảm từ $400{,}000$ xuống $380{,}000$ USD (lỗ $20{,}000$ USD). Chỉ số giảm xuống $1600 \times 0{,}95 = 1520$ điểm, nên lãi HĐTL:
>
> $$
> \Pi = 1 \times 250 \times (1600 - 1520) = 20{,}000 \text{ USD}
> $$
>
> Kết quả ròng: lỗ $20{,}000$ cộng lãi $20{,}000$ bằng $0$; rủi ro được phòng ngừa hoàn hảo, và tiết kiệm chi phí giao dịch so với bán toàn bộ danh mục rồi mua lại.

> [!obs] Dạng: Phòng ngừa Rủi ro Thuần
> Định chế chỉ phòng ngừa phần chênh lệch ròng giữa tài sản và nợ nhạy cảm với lãi suất, theo **Phòng ngừa Chéo (Cross-Hedging) và Rủi ro Thuần**, không phòng ngừa toàn bộ giá trị tài sản.

> [!exm] Dạng: Phòng ngừa Rủi ro Thuần
> Một ngân hàng có $300$ triệu USD tài sản dài hạn nhạy cảm với lãi suất và $220$ triệu USD nợ dài hạn lãi suất cố định bù trừ biến động giá trị, theo cách tính của bài giảng.
>
> $$
> \text{Rủi ro thuần} = 300 - 220 = 80 \text{ triệu USD}
> $$
>
> Ngân hàng chỉ cần bán HĐTL cho giá trị $80$ triệu USD, không phải $300$ triệu USD. Nếu giá HĐTL xấp xỉ mệnh giá và độ nhạy tương đương, số hợp đồng cần bán là $\frac{80{,}000{,}000}{100{,}000} = 800$ hợp đồng.

> [!obs] Dạng: Đầu cơ bằng HĐTL Một cổ phiếu (SSF)
> Một SSF có giá trị $100$ cổ phiếu nhân giá. Theo **Đòn bẩy và Tỷ suất Sinh lời trên Ký quỹ**, ký quỹ $20\%$ ứng với tỷ lệ đòn bẩy $L = \frac{1}{0{,}2} = 5$.

> [!exm] Dạng: Đầu cơ bằng HĐTL Một cổ phiếu (SSF)
> Nhà đầu cơ kỳ vọng cổ phiếu Zyco tăng và mua $1$ SSF Zyco ($100$ cổ phiếu) ở giá $50$ USD, ký quỹ $20\%$. Giá trị hợp đồng $100 \times 50 = 5{,}000$ USD, ký quỹ $m_0 = 1{,}000$ USD. Giá Zyco tăng lên $53$ USD:
>
> $$
> \Pi = 100 \times (53 - 50) = 300 \text{ USD}, \qquad R_m = \frac{300}{1{,}000} = 30\%
> $$
>
> Tỷ suất sinh lời trên vốn ký quỹ là $30\%$ trong khi cổ phiếu chỉ tăng $6\%$, đúng bằng $L \times 6\% = 5 \times 6\%$.


# Thị trường Quyền chọn (Options Market)

## Khái niệm, Phân loại và Cơ chế Giao dịch

> [!def] Hợp đồng Quyền chọn (Options Contract)
> Hợp đồng Quyền chọn là thỏa thuận tài chính trao cho bên mua (**Long Option / Holder**) **quyền, nhưng không phải nghĩa vụ**, mua hoặc bán một lượng tài sản cơ sở xác định tại mức giá thực hiện $K$ vào hoặc trước ngày đáo hạn $T$. Đổi lại, bên mua trả một khoản phí ban đầu (premium) cho bên bán (**Short Option / Writer**), người có nghĩa vụ thực hiện hợp đồng khi bên mua kích hoạt quyền.
>
> **Toàn cảnh phân loại qua lăng kính 5W1H:**
> - **What (Tài sản cơ sở?):** Cổ phiếu, chỉ số cổ phiếu, ngoại tệ, hàng hóa, hợp đồng tương lai và các tài sản tài chính khác.
> - **Where (Nơi giao dịch?):** Sở giao dịch quyền chọn chuẩn hóa như CBOE, CME, Nasdaq PHLX (có thanh toán bù trừ tập trung) hoặc thị trường phi tập trung (OTC).
> - **When (Thời điểm thực hiện?):** Quyền chọn kiểu Âu chỉ thực hiện tại ngày đáo hạn $T$; quyền chọn kiểu Mỹ có thể thực hiện bất kỳ lúc nào đến đáo hạn $T$.
> - **Why (Mục đích?):** Đầu cơ theo biến động giá với tổn thất bị chặn, phòng ngừa rủi ro (khóa sàn hoặc trần giá), tạo thu nhập từ phí quyền chọn và cấu trúc hóa sản phẩm tài chính.
> - **How (Cơ chế vận hành?):** Vận hành trên **tính bất đối xứng giữa quyền và nghĩa vụ**: bên mua trả phí để giữ quyền lựa chọn và từ bỏ khi bất lợi; bên bán nhận phí trước và đáp ứng nghĩa vụ đối ứng khi quyền được thực hiện.

> [!def] Quyền chọn Mua và Quyền chọn Bán
> 1. **Quyền chọn mua (Call Option):** Trao cho người nắm giữ quyền mua tài sản cơ sở tại giá thực hiện $K$. Người mua Call hưởng lợi khi giá tài sản tăng đủ mạnh.
> 2. **Quyền chọn bán (Put Option):** Trao cho người nắm giữ quyền bán tài sản cơ sở tại giá thực hiện $K$. Người mua Put hưởng lợi khi giá tài sản giảm đủ mạnh.
>
> Mỗi hợp đồng có hai phía:
> - **Long Option:** Người mua trả phí để nắm quyền thực hiện.
> - **Short Option:** Người bán nhận phí và có nghĩa vụ đáp ứng khi người mua thực hiện quyền.
>
> Người mua quyền chọn có lỗ tối đa bằng phí đã trả. Người bán quyền chọn mua không có bảo đảm có thể chịu lỗ không giới hạn nếu giá tài sản tăng không giới hạn.

> [!def] Quyền chọn Kiểu Mỹ và Kiểu Âu
> 1. **Quyền chọn kiểu Mỹ (American Option):** Có thể thực hiện vào bất kỳ thời điểm nào từ khi hợp đồng có hiệu lực đến ngày đáo hạn.
> 2. **Quyền chọn kiểu Âu (European Option):** Chỉ được thực hiện vào đúng ngày đáo hạn.
>
> Quyền chọn kiểu Mỹ có tính linh hoạt cao hơn do cho phép thực hiện sớm. Khi các điều kiện khác giống nhau, giá quyền chọn kiểu Mỹ không thấp hơn quyền chọn kiểu Âu tương ứng:
>
> $$
> C_A\ge C_E,\qquad P_A\ge P_E.
> $$
>
> Với quyền chọn mua trên cổ phiếu không trả cổ tức, trong mô hình thị trường chuẩn có lãi suất không âm, việc thực hiện sớm không mang lại lợi ích kinh tế nên $C_A=C_E$.

> [!def] Trạng thái Giá trị Quyền chọn
> Trạng thái giá trị (Moneyness) được xác định bằng quan hệ giữa giá tài sản cơ sở $S$ và giá thực hiện $K$.
>
> $$
> \begin{array}{|c|c|c|}
> \hline
> \textbf{Trạng thái} & \textbf{Call} & \textbf{Put}\\
> \hline
> \text{Có lời (ITM)} & S>K & S<K\\
> \hline
> \text{Hòa vốn nội tại (ATM)} & S=K & S=K\\
> \hline
> \text{Kiệt giá (OTM)} & S<K & S>K\\
> \hline
> \end{array}
> $$
>
> Trạng thái ITM chỉ phản ánh giá trị nội tại dương, không đồng nghĩa với lợi nhuận ròng dương sau khi trừ phí quyền chọn.

> [!def] Tổ chức Giao dịch và Thanh toán Bù trừ
> 1. **Sở giao dịch quyền chọn:** Chuẩn hóa tài sản cơ sở, quy mô hợp đồng, giá thực hiện, ngày đáo hạn và bước giá. Một hợp đồng quyền chọn cổ phiếu thường đại diện cho $100$ cổ phiếu.
> 2. **Options Clearing Corporation (OCC):** Đóng vai trò đối tác thanh toán bù trừ trung tâm, quản lý nghĩa vụ thực hiện và giảm rủi ro đối tác.
> 3. **Phí quyền chọn (Premium):** Người mua trả phí khi mở vị thế. Người bán nhận phí nhưng có thể phải ký quỹ hoặc cung cấp tài sản bảo đảm.
>
> So với HĐTL, quyền chọn khác biệt ở cấu trúc nghĩa vụ: cả hai phía HĐTL đều chịu nghĩa vụ thực hiện, còn người mua quyền chọn có quyền từ bỏ hợp đồng.
>
> Quyền chọn có phí ban đầu, trong khi HĐTL thông thường không yêu cầu trả phí mua hợp đồng mà sử dụng cơ chế ký quỹ và đánh giá lại theo thị trường.

## Cấu trúc Payoff, Profit và Điểm Hòa vốn

> [!def] Payoff và Profit
> **Payoff** là dòng tiền phát sinh từ quyền chọn tại ngày đáo hạn, chưa tính phí giao dịch ban đầu.
>
> **Profit** là lãi lỗ ròng của vị thế sau khi tính phí quyền chọn:
>
> $$
> \Pi_{\text{Long}}=\text{Payoff}_{\text{Long}}-\text{Phí ban đầu}.
> $$
>
> $$
> \Pi_{\text{Short}}=\text{Phí ban đầu}-\text{Payoff}_{\text{Long}}.
> $$
>
> Phân biệt hai đại lượng:
> - $C_0,P_0$: Giá trị của Call và Put tại thời điểm định giá $0$.
> - $c,p$: Phí Call và Put thực tế tại thời điểm mở vị thế, dùng để tính lãi lỗ.
>
> Nếu giao dịch tại thời điểm $0$ đúng bằng giá định giá thì $c=C_0$ và $p=P_0$.
>
> Trong các bài tập lãi lỗ tại đáo hạn, phí được trừ trực tiếp theo quy ước của bài giảng. Nếu cần tính lợi nhuận kinh tế tại cùng thời điểm $T$, phải tính cả giá trị thời gian của phí:
>
> $$
> \Pi_{LC,T}=(S_T-K)^+-ce^{\delta T}.
> $$
>
> Tương tự, đối với Long Put:
>
> $$
> \Pi_{LP,T}=(K-S_T)^+-pe^{\delta T}.
> $$
>
> Phí đã trả là chi phí chìm khi quyết định thực hiện quyền tại đáo hạn. Do đó, quyết định thực hiện dựa trên giá trị nội tại, không dựa trên dấu của lợi nhuận ròng.

> [!thm] Lãi lỗ Bốn Vị thế Quyền chọn
> Xét quyền chọn có giá thực hiện $K$, giá tài sản tại đáo hạn $S_T$, phí Call $c$ và phí Put $p$.
>
> 1. **Long Call:**
>
> $$
> \Pi_{LC}=\max(S_T-K,0)-c.
> $$
>
> 2. **Short Call:**
>
> $$
> \Pi_{SC}=c-\max(S_T-K,0).
> $$
>
> 3. **Long Put:**
>
> $$
> \Pi_{LP}=\max(K-S_T,0)-p.
> $$
>
> 4. **Short Put:**
>
> $$
> \Pi_{SP}=p-\max(K-S_T,0).
> $$
>
> Các kết quả đặc trưng:
>
> $$
> \begin{array}{|c|c|c|c|}
> \hline
> \textbf{Vị thế}&\textbf{Hòa vốn}&\textbf{Lãi tối đa}&\textbf{Lỗ tối đa}\\
> \hline
> LC&K+c&+\infty&c\\
> \hline
> SC&K+c&c&+\infty\\
> \hline
> LP&K-p&K-p&p\\
> \hline
> SP&K-p&p&K-p\\
> \hline
> \end{array}
> $$
>
> Bảng giả định $S_T\ge0$ và $0\le p\le K$. Các giá trị lỗ tối đa được ghi theo độ lớn.

> [!prf]
> 1. **Long Call:** Nếu $S_T\le K$, người mua bỏ quyền và lỗ $c$. Nếu $S_T>K$, người mua thực hiện mua ở $K$, nhận giá trị $S_T-K$:
>
> $$
> \Pi_{LC}=
> \begin{cases}
> -c,&S_T\le K,\\
> S_T-K-c,&S_T>K.
> \end{cases}
> $$
>
> Giải $\Pi_{LC}=0$ trong miền thực hiện quyền thu được $S_T=K+c$.
>
> 2. **Short Call:** Người bán có dòng tiền đối ứng với Long Call nên:
>
> $$
> \Pi_{SC}=-\Pi_{LC}=c-\max(S_T-K,0).
> $$
>
> Khi $S_T\to+\infty$, $\Pi_{SC}\to-\infty$.
>
> 3. **Long Put:** Nếu $S_T\ge K$, người mua bỏ quyền và lỗ $p$. Nếu $S_T<K$, thực hiện bán ở $K$:
>
> $$
> \Pi_{LP}=
> \begin{cases}
> K-S_T-p,&S_T<K,\\
> -p,&S_T\ge K.
> \end{cases}
> $$
>
> Giải $\Pi_{LP}=0$ thu được $S_T=K-p$. Vì $S_T\ge0$, lãi tối đa đạt khi $S_T=0$, bằng $K-p$.
>
> 4. **Short Put:** Người bán có lãi lỗ ngược dấu:
>
> $$
> \Pi_{SP}=p-\max(K-S_T,0).
> $$
>
> Khi $S_T=0$, lỗ ròng bằng $K-p$, là mức lỗ tối đa.
>
> Trong mỗi cặp Long/Short của cùng hợp đồng:
>
> $$
> \Pi_{LC}+\Pi_{SC}=0,\qquad
> \Pi_{LP}+\Pi_{SP}=0.
> $$
>
> Do đó lãi lỗ hai phía là trò chơi tổng bằng không nếu bỏ qua chi phí giao dịch và các yếu tố khác.

> [!prp] Quy tắc Thực hiện Quyền tại Đáo hạn
> 1. Người mua Call thực hiện khi $S_T>K$.
> 2. Người mua Put thực hiện khi $S_T<K$.
> 3. Khi $S_T=K$, giá trị nội tại bằng $0$, nên thực hiện hay không không tạo thêm payoff.
>
> Quy tắc này không phụ thuộc vào phí đã trả. Một quyền chọn ITM vẫn nên được thực hiện về mặt kinh tế dù tổng lợi nhuận ròng âm, nếu không có chi phí thực hiện bổ sung.

## Cấu trúc Giá Quyền chọn và Các Yếu tố Định giá

> [!def] Giá trị Nội tại và Giá trị Thời gian
> Phí quyền chọn tại thời điểm định giá được phân rã thành:
>
> $$
> \text{Phí quyền chọn}
> =\text{Giá trị nội tại}+\text{Giá trị thời gian}.
> $$
>
> Giá trị nội tại:
>
> $$
> IV_C=\max(S-K,0),\qquad
> IV_P=\max(K-S,0).
> $$
>
> Giá trị thời gian tại thời điểm $0$:
>
> $$
> TV_C=C_0-\max(S_0-K,0),
> $$
>
> $$
> TV_P=P_0-\max(K-S_0,0).
> $$
>
> Đối với quyền chọn kiểu Mỹ, giá trị thời gian không âm. Đối với quyền chọn kiểu Âu, chênh lệch giữa giá quyền chọn và giá trị nội tại hiện tại có thể âm trong một số trường hợp.
>
> Giá trị thời gian thường đáng kể quanh vùng ATM và tiến về $0$ khi đến đáo hạn.

> [!prp] Các Yếu tố Ảnh hưởng đến Giá Quyền chọn
> Trong mô hình quyền chọn kiểu Âu trên cổ phiếu không trả cổ tức, với các yếu tố khác giữ nguyên:
>
> $$
> \begin{array}{|c|c|c|c|}
> \hline
> \textbf{Yếu tố tăng}&\textbf{Ký hiệu}&\textbf{Call}&\textbf{Put}\\
> \hline
> \text{Giá tài sản cơ sở}&S&\uparrow&\downarrow\\
> \hline
> \text{Giá thực hiện}&K&\downarrow&\uparrow\\
> \hline
> \text{Độ biến động}&\sigma&\uparrow&\uparrow\\
> \hline
> \text{Lực lãi suất phi rủi ro}&\delta&\uparrow&\downarrow\\
> \hline
> \end{array}
> $$
>
> Khi thời gian đến đáo hạn tăng, giá quyền chọn mua kiểu Âu không cổ tức với lãi suất không âm thường tăng theo mô hình Black–Scholes. Giá quyền chọn bán kiểu Âu không nhất thiết tăng theo thời gian trong mọi trường hợp.
>
> Độ biến động $\sigma$ tăng làm giá Call và Put tăng trong mô hình Black–Scholes vì người mua hưởng lợi từ biến động thuận lợi nhưng có thể từ bỏ quyền khi biến động bất lợi.
>
> Các quan hệ trên không được áp dụng máy móc cho mọi loại quyền chọn hoặc tài sản có cổ tức.

## Ngang giá Quyền chọn Mua – Bán

> [!thm] Ngang giá Quyền chọn Mua – Bán
> Xét Call và Put kiểu Âu trên cùng tài sản cơ sở, có giá thực hiện $K$ và ngày đáo hạn $T$. Giả sử tài sản không trả cổ tức trước đáo hạn, thị trường không có arbitrage và lực lãi suất phi rủi ro $\delta$ không đổi.
>
> Khi đó:
>
> $$
> C_0+Ke^{-\delta T}=P_0+S_0.
> $$
>
> Tương đương:
>
> $$
> P_0=C_0+Ke^{-\delta T}-S_0.
> $$
>
> Nếu sử dụng lãi suất hiệu dụng năm $i$:
>
> $$
> C_0+\frac{K}{(1+i)^T}=P_0+S_0.
> $$
>
> Hai biểu thức tương đương theo **Quy ước Thời gian và Lãi suất**.

> [!prf]
> Xây dựng hai danh mục:
>
> - Danh mục A: Mua một Call và nắm trái phiếu phi rủi ro thanh toán $K$ tại $T$.
> - Danh mục B: Mua một Put và một đơn vị tài sản cơ sở.
>
> Tại đáo hạn:
>
> $$
> V_A(T)=(S_T-K)^++K=\max(S_T,K).
> $$
>
> Mặt khác:
>
> $$
> V_B(T)=(K-S_T)^++S_T=\max(S_T,K).
> $$
>
> Vì hai danh mục có cùng payoff trong mọi trạng thái, theo **Nguyên lý Không kinh doanh Chênh lệch giá**, giá trị hiện tại của chúng phải bằng nhau:
>
> $$
> C_0+Ke^{-\delta T}=P_0+S_0.
> $$

> [!prp] Tài sản Tổng hợp từ Quyền chọn
> Từ **Ngang giá Quyền chọn Mua – Bán**, có thể tái tạo các tài sản bằng danh mục tương đương:
>
> 1. **Cổ phiếu tổng hợp:**
>
> $$
> S_0=C_0-P_0+Ke^{-\delta T}.
> $$
>
> Mua Call, bán Put và mua trái phiếu phi rủi ro thanh toán $K$.
>
> 2. **Trái phiếu phi rủi ro tổng hợp:**
>
> $$
> Ke^{-\delta T}=P_0+S_0-C_0.
> $$
>
> Mua Put, mua cổ phiếu và bán Call.
>
> 3. **Quyền chọn mua tổng hợp:**
>
> $$
> C_0=P_0+S_0-Ke^{-\delta T}.
> $$
>
> Mua Put, mua cổ phiếu và bán trái phiếu phi rủi ro thanh toán $K$ (vay $Ke^{-\delta T}$).
>
> 4. **Quyền chọn bán tổng hợp:**
>
> $$
> P_0=C_0+Ke^{-\delta T}-S_0.
> $$
>
> Mua Call, mua trái phiếu phi rủi ro thanh toán $K$ và bán khống cổ phiếu.
>
> Các danh mục tổng hợp có cùng payoff tại đáo hạn với tài sản được tái tạo, dưới các giả thiết của **Ngang giá Quyền chọn Mua – Bán**.

> [!prp] Kinh doanh Chênh lệch giá Quyền chọn
> Đặt:
>
> $$
> A=C_0+PV(K),\qquad B=P_0+S_0,
> $$
>
> trong đó $PV(K)=Ke^{-\delta T}$ hoặc $K/(1+i)^T$ tùy quy ước lãi suất.
>
> Vì hai danh mục có cùng payoff tại đáo hạn:
>
> 1. Nếu $A>B$: Bán danh mục A và mua danh mục B.
> 2. Nếu $A<B$: Mua danh mục A và bán danh mục B.
>
> Lợi nhuận arbitrage nhận ngay tại thời điểm đầu là $|A-B|$, giả sử không có chi phí giao dịch, giới hạn bán khống hoặc chênh lệch lãi suất vay và cho vay.

## Mô hình Định giá Black–Scholes

> [!def] Giả thiết Mô hình Black–Scholes
> Mô hình Black–Scholes định giá quyền chọn kiểu Âu dựa trên các giả thiết:
>
> 1. Giá tài sản cơ sở tuân theo chuyển động Brown hình học với độ biến động $\sigma$ không đổi.
> 2. Lực lãi suất phi rủi ro $\delta$ không đổi.
> 3. Tài sản cơ sở không trả cổ tức trước đáo hạn.
> 4. Thị trường không có arbitrage, không có chi phí giao dịch và cho phép giao dịch liên tục.
> 5. Có thể vay, cho vay phi rủi ro và bán khống theo các giả thiết của mô hình.
>
> Dưới xác suất trung hòa rủi ro $\mathbb Q$, giá tài sản tại đáo hạn có dạng:
>
> $$
> S_T=S_0\exp\left[\left(\delta-\frac{\sigma^2}{2}\right)T+\sigma\sqrt T Z\right],
> \qquad Z\sim N(0,1).
> $$
>
> Đây là một trường hợp của **Phân phối Lognormal**.

> [!thm] Công thức Black–Scholes
> Với quyền chọn mua kiểu Âu không cổ tức, giá hiện tại là:
>
> $$
> C_0=S_0\Phi(d_1)-Ke^{-\delta T}\Phi(d_2),
> $$
>
> trong đó:
>
> $$
> d_1=\frac{\ln(S_0/K)+(\delta+\sigma^2/2)T}{\sigma\sqrt T},
> \qquad
> d_2=d_1-\sigma\sqrt T.
> $$
>
> Giá quyền chọn bán tương ứng:
>
> $$
> P_0=Ke^{-\delta T}\Phi(-d_2)-S_0\Phi(-d_1).
> $$
>
> Trong đó:
> - $\Phi$ là hàm phân phối tích lũy chuẩn tắc theo **Phân phối Chuẩn Tắc**.
> - $\Phi(d_1)$ là Delta của Call.
> - $\Phi(d_2)$ là xác suất trung hòa rủi ro để Call kết thúc ITM, tức $\mathbb Q(S_T>K)$.
> - $Ke^{-\delta T}$ là hiện giá của giá thực hiện.
>
> Công thức áp dụng khi $T>0$, $\sigma>0$ và các giả thiết mô hình được thỏa mãn.

> [!prf]
> Giá Put được suy ra trực tiếp từ **Ngang giá Quyền chọn Mua – Bán**:
>
> $$
> P_0=C_0+Ke^{-\delta T}-S_0.
> $$
>
> Thay công thức giá Call:
>
> $$
> \begin{aligned}
> P_0
> &=S_0\Phi(d_1)-Ke^{-\delta T}\Phi(d_2)
> +Ke^{-\delta T}-S_0\\
> &=Ke^{-\delta T}[1-\Phi(d_2)]
> -S_0[1-\Phi(d_1)].
> \end{aligned}
> $$
>
> Theo **Phân phối Chuẩn Tắc**, $1-\Phi(d)=\Phi(-d)$, suy ra:
>
> $$
> P_0=Ke^{-\delta T}\Phi(-d_2)-S_0\Phi(-d_1).
> $$

> [!prp] Delta Quyền chọn
> Delta đo độ nhạy cấp một của giá quyền chọn theo giá tài sản cơ sở:
>
> $$
> \Delta=\frac{\partial V}{\partial S}.
> $$
>
> Trong mô hình Black–Scholes không cổ tức:
>
> $$
> \Delta_C=\Phi(d_1),\qquad
> \Delta_P=\Phi(d_1)-1.
> $$
>
> Vì $0<\Phi(d_1)<1$:
>
> $$
> 0<\Delta_C<1,\qquad -1<\Delta_P<0.
> $$
>
> Với biến động nhỏ $\Delta S$, giá quyền chọn thay đổi xấp xỉ:
>
> $$
> \Delta C\approx\Delta_C\Delta S,\qquad
> \Delta P\approx\Delta_P\Delta S.
> $$
>
> Đây là trường hợp của **Độ nhạy Cấp Một và Cấp Hai**.

## Chiến lược Đầu cơ và Phòng ngừa Rủi ro

> [!def] Đầu cơ bằng Quyền chọn
> Nhà đầu cơ sử dụng quyền chọn để thiết lập vị thế theo kỳ vọng biến động giá mà không cần mua trực tiếp toàn bộ tài sản cơ sở.
>
> 1. **Kỳ vọng giá tăng:** Mua Call.
> 2. **Kỳ vọng giá giảm:** Mua Put.
> 3. **Kỳ vọng giá đi ngang hoặc biến động ít:** Có thể bán quyền chọn để thu phí, nhưng phải chấp nhận nghĩa vụ và rủi ro của vị thế bán.
>
> Người mua quyền chọn có thể đạt tỷ suất sinh lời cao nhờ vốn ban đầu chỉ bằng phí quyền chọn, nhưng cũng có thể mất toàn bộ phí khi dự báo sai.

> [!prp] Đòn bẩy Quyền chọn
> Với một hợp đồng Call có hệ số nhân $M$, phí mỗi đơn vị $c$ và giá thực hiện $K$, vốn ban đầu là:
>
> $$
> I_0=Mc.
> $$
>
> Tỷ suất sinh lời tại đáo hạn:
>
> $$
> R_C=\frac{M[\max(S_T-K,0)-c]}{Mc}
> =\frac{\max(S_T-K,0)-c}{c}.
> $$
>
> Khi $S_T\le K$, $R_C=-100\%$.
>
> Khi $S_T>K+c$, tỷ suất sinh lời dương và có thể rất lớn so với tỷ lệ biến động của tài sản cơ sở.

> [!def] Bán Quyền chọn Mua Có Bảo đảm
> Chiến lược Covered Call kết hợp:
>
> 1. Nắm giữ một đơn vị tài sản cơ sở, mua ở giá $S_0$.
> 2. Bán một Call có giá thực hiện $K$, nhận phí $c$.
>
> Lãi lỗ ròng tại đáo hạn:
>
> $$
> \Pi_{CC}=S_T-S_0+c-\max(S_T-K,0).
> $$
>
> Tương đương:
>
> $$
> \Pi_{CC}=
> \begin{cases}
> S_T-S_0+c,&S_T\le K,\\
> K-S_0+c,&S_T>K.
> \end{cases}
> $$
>
> Phí thu được tạo vùng đệm khi giá giảm, nhưng lợi nhuận tối đa bị giới hạn ở $K-S_0+c$. Chiến lược phù hợp khi nhà đầu tư dự báo giá đi ngang hoặc tăng không đáng kể.

> [!def] Quyền chọn Bán Bảo vệ
> Chiến lược Protective Put kết hợp:
>
> 1. Nắm giữ một đơn vị tài sản cơ sở, mua ở giá $S_0$.
> 2. Mua một Put có giá thực hiện $K$, trả phí $p$.
>
> Lãi lỗ ròng:
>
> $$
> \Pi_{PP}=S_T-S_0+\max(K-S_T,0)-p.
> $$
>
> Tương đương:
>
> $$
> \Pi_{PP}=
> \begin{cases}
> K-S_0-p,&S_T<K,\\
> S_T-S_0-p,&S_T\ge K.
> \end{cases}
> $$
>
> Giá trị danh mục tại đáo hạn không thấp hơn $K$, nên mức lỗ tối đa theo quy ước bài tập là $S_0-K+p$ khi $K\le S_0$.
>
> Chiến lược duy trì khả năng hưởng lợi khi giá tăng, đổi lại phải trả phí bảo hiểm.

> [!def] Quyền chọn Chỉ số, Tiền tệ và HĐTL
> 1. **Quyền chọn chỉ số (Index Options):** Mua Put trên chỉ số để bảo vệ danh mục cổ phiếu trước cú sốc thị trường. Quyền chọn dài hạn LEAPS có thể được sử dụng để phòng vệ nhiều năm.
> 2. **Quyền chọn tiền tệ (Currency Options):** Doanh nghiệp có khoản phải thu ngoại tệ mua Put để bảo vệ tỷ giá sàn; doanh nghiệp có khoản phải trả ngoại tệ mua Call để giới hạn tỷ giá mua.
> 3. **Quyền chọn trên HĐTL (Futures Options):** Tài sản cơ sở là hợp đồng tương lai. Khi lo ngại lãi suất tăng làm giá HĐTL trái phiếu giảm, nhà đầu tư có thể mua Put trên HĐTL trái phiếu.
>
> So với phòng ngừa bằng HĐTL, quyền chọn có phí ban đầu nhưng cho phép giữ lại lợi ích khi thị trường biến động thuận lợi.

## Quyền chọn trong Tài chính Doanh nghiệp

> [!def] Vốn Cổ phần như Quyền chọn Mua
> Xét doanh nghiệp có tổng giá trị tài sản tại thời điểm đáo hạn nợ là $V_T$ và nghĩa vụ nợ phải trả $D$, giả sử trách nhiệm hữu hạn và không có chi phí phá sản.
>
> Giá trị vốn cổ phần tại thời điểm đó:
>
> $$
> E_T=\max(V_T-D,0).
> $$
>
> Nếu $V_T>D$, cổ đông trả nợ $D$ và giữ phần còn lại $V_T-D$.
>
> Nếu $V_T\le D$, doanh nghiệp không đủ tài sản trả nợ, cổ đông nhận giá trị bằng $0$.
>
> Vì vậy, vốn cổ phần có payoff tương tự quyền chọn mua trên tài sản doanh nghiệp với giá thực hiện $D$.

> [!prp] Nợ Rủi ro và Quyền chọn Vỡ nợ
> Trong mô hình cấu trúc vốn đơn giản, giá trị chủ nợ nhận tại đáo hạn là:
>
> $$
> B_T=\min(V_T,D).
> $$
>
> Sử dụng đẳng thức:
>
> $$
> \min(V_T,D)=D-\max(D-V_T,0),
> $$
>
> suy ra:
>
> $$
> B_T=D-(D-V_T)^+.
> $$
>
> Do đó nợ rủi ro có thể được biểu diễn như trái phiếu phi rủi ro mệnh giá $D$ trừ một quyền chọn bán trên tài sản doanh nghiệp.
>
> Quyền chọn bán vỡ nợ phản ánh phần tổn thất mà chủ nợ phải gánh khi giá trị tài sản thấp hơn nghĩa vụ nợ.

> [!prp] Chuyển dịch Rủi ro giữa Cổ đông và Chủ nợ
> Vì vốn cổ phần có cấu trúc payoff của Call, giá trị vốn cổ phần có thể tăng khi độ biến động tài sản doanh nghiệp tăng, ngay cả khi tổng giá trị doanh nghiệp không tăng.
>
> Trong tình trạng kiệt quệ tài chính, cổ đông có thể ưu tiên dự án rủi ro cao:
>
> - Nếu dự án thành công, phần giá trị vượt nghĩa vụ nợ thuộc về cổ đông.
> - Nếu dự án thất bại, tổn thất vượt vốn cổ phần do chủ nợ gánh chịu.
>
> Hiện tượng này tạo động cơ chuyển dịch rủi ro (Risk Shifting) và giải thích vai trò của các điều khoản ràng buộc trong hợp đồng vay.

> [!def] Quyền chọn Cổ phiếu Nhân viên
> Employee Stock Options trao cho người lao động hoặc nhà quản lý quyền mua cổ phiếu doanh nghiệp ở giá thực hiện xác định.
>
> Công cụ này giúp gắn lợi ích của nhà quản lý với giá trị cổ đông, nhưng cũng có thể khuyến khích chấp nhận rủi ro quá mức hoặc thao túng thời điểm cấp quyền.
>
> Giá trị kinh tế của quyền chọn phụ thuộc vào giá cổ phiếu, giá thực hiện, thời gian còn lại và độ biến động.

> [!def] Quyền chọn Thực
> Quyền chọn thực (Real Options) là quyền lựa chọn một hành động quản trị đối với dự án đầu tư khi thông tin tương lai được cập nhật.
>
> Các loại quyền chọn thực:
> 1. **Quyền trì hoãn:** Chờ điều kiện thị trường thuận lợi trước khi đầu tư.
> 2. **Quyền mở rộng:** Tăng quy mô dự án nếu kết quả tốt.
> 3. **Quyền từ bỏ:** Dừng dự án khi kết quả bất lợi.
> 4. **Quyền đầu tư theo giai đoạn:** Chỉ tiếp tục giai đoạn sau nếu giai đoạn trước đạt yêu cầu.
>
> Nếu chi phí đầu tư tại thời điểm quyết định là $K$ và giá trị dự án khi triển khai là $V_T$, payoff của quyền đầu tư:
>
> $$
> X_T=\max(V_T-K,0).
> $$
>
> Giá trị linh hoạt này không được phản ánh đầy đủ trong NPV tĩnh, vì NPV tĩnh thường giả định quyết định đầu tư đã được xác định trước.

## Các Loại Rủi ro khi Giao dịch Quyền chọn

> [!def] Phân loại Rủi ro Giao dịch Quyền chọn
> 1. **Rủi ro thị trường và độ biến động (Market & Volatility Risk):** Giá trị quyền chọn biến động mạnh theo giá tài sản cơ sở, độ biến động ngụ ý $\sigma$ và lãi suất; với vị thế bán quyền chọn mua trần (Naked Short Call), mức lỗ tiềm tàng là không giới hạn khi $S_T \to +\infty$.
> 2. **Rủi ro suy giảm giá trị thời gian (Time Decay Risk):** Giá trị thời gian $TV$ hao mòn dần và tiến về $0$ khi đến đáo hạn; nếu giá tài sản cơ sở không biến động đủ mạnh trước $T$, bên mua quyền chọn có thể mất toàn bộ phí ban đầu.
> 3. **Rủi ro đòn bẩy (Leverage Risk):** Do phí quyền chọn nhỏ hơn nhiều so với giá tài sản cơ sở, biến động giá bất lợi nhẹ cũng có thể khiến tỷ suất sinh lời của vị thế mua quyền chọn giảm về $-100\%$.
> 4. **Rủi ro thực hiện sớm (Early Exercise / Assignment Risk):** Với quyền chọn kiểu Mỹ, bên bán có thể bị chỉ định thực hiện nghĩa vụ bất kỳ lúc nào trước đáo hạn (đặc biệt quanh ngày giao dịch không hưởng cổ tức với Call hoặc khi Put sâu trong trạng thái ITM).
> 5. **Rủi ro cơ sở trong phòng ngừa (Basis Risk):** Khi dùng quyền chọn chỉ số để bảo vệ một danh mục cổ phiếu cụ thể, sự sai lệch tương quan hoặc hệ số $\beta$ khiến khoản lãi từ quyền chọn không bù đắp trọn vẹn tổn thất của danh mục.
> 6. **Rủi ro thanh khoản và tín dụng đối tác (Liquidity & Counterparty Risk):** Chênh lệch giá mua–bán rộng ở các quyền chọn sâu OTM/ITM hoặc kỳ hạn dài; rủi ro tín dụng được giảm thiểu trên sở giao dịch nhờ OCC nhưng hiện hữu trên thị trường OTC.

## Các Dạng Bài Tập Tiêu Biểu Thị trường Quyền chọn

> [!obs] Dạng: Xác định Trạng thái và Quyết định Thực hiện
> So sánh $S_T$ với $K$ theo **Trạng thái Giá trị Quyền chọn**.
>
> - Call ITM khi $S_T>K$.
> - Put ITM khi $S_T<K$.
> - Quyết định thực hiện dựa trên giá trị nội tại, không dựa trên lãi lỗ ròng.
>
> Sau đó sử dụng **Lãi lỗ Bốn Vị thế Quyền chọn** để tính lợi nhuận.

> [!exm] Dạng: Xác định Trạng thái và Quyết định Thực hiện
> Giá cổ phiếu tại đáo hạn là $S_T=105$ USD. Xét ba hợp đồng:
>
> 1. Call A: $K=100$, phí $c=4$.
> 2. Call B: $K=102$, phí $c=4$.
> 3. Put C: $K=100$, phí $p=3$.
>
> Giải pháp:
>
> Hợp đồng A có $S_T>K$, nên ITM và được thực hiện:
>
> $$
> \Pi_A=(105-100)-4=1\text{ USD}.
> $$
>
> Hợp đồng B cũng ITM vì $105>102$, nên vẫn thực hiện:
>
> $$
> \Pi_B=(105-102)-4=-1\text{ USD}.
> $$
>
> Mặc dù lợi nhuận ròng âm, thực hiện quyền giúp giảm lỗ từ $4$ USD xuống $1$ USD.
>
> Hợp đồng C là Put OTM vì $105>100$, nên bỏ quyền:
>
> $$
> \Pi_C=0-3=-3\text{ USD}.
> $$

> [!obs] Dạng: Lãi lỗ Vị thế Quyền chọn
> Xác định vị thế Long/Short và loại Call/Put, sau đó áp dụng **Lãi lỗ Bốn Vị thế Quyền chọn**.
>
> Với Short Call:
>
> $$
> \Pi_{SC}=c-\max(S_T-K,0).
> $$
>
> Với Long Put:
>
> $$
> \Pi_{LP}=\max(K-S_T,0)-p.
> $$
>
> Nếu có $Q$ hợp đồng, mỗi hợp đồng gồm $M$ đơn vị tài sản, nhân lãi lỗ mỗi đơn vị với $QM$.

> [!exm] Dạng: Lãi lỗ Vị thế Quyền chọn
> Nhà đầu tư bán một Call cổ phiếu ABC với $K=40$ USD và nhận phí $c=3$ USD. Tính lãi lỗ khi $S_T=35,\ 40,\ 45$ USD.
>
> Giải pháp:
>
> Áp dụng:
>
> $$
> \Pi_{SC}=3-\max(S_T-40,0).
> $$
>
> 1. Khi $S_T=35<40$, người mua bỏ quyền:
>
> $$
> \Pi_{SC}=3-0=3\text{ USD}.
> $$
>
> 2. Khi $S_T=40$, giá trị nội tại bằng $0$:
>
> $$
> \Pi_{SC}=3\text{ USD}.
> $$
>
> 3. Khi $S_T=45>40$, người mua thực hiện quyền:
>
> $$
> \Pi_{SC}=3-(45-40)=-2\text{ USD}.
> $$
>
> Điểm hòa vốn của Short Call là $K+c=43$ USD.

> [!obs] Dạng: Tìm Điểm Hòa vốn và Giá Mục tiêu
> Điểm hòa vốn được xác định bằng cách giải phương trình $\Pi=0$ trong miền quyền chọn được thực hiện.
>
> - Long Call và Short Call: $S_T^*=K+c$.
> - Long Put và Short Put: $S_T^*=K-p$.
>
> Nếu đề yêu cầu lợi nhuận mục tiêu $G$, thay $\Pi=G$ vào công thức lãi lỗ tương ứng rồi giải theo $S_T$.
>
> Cần kiểm tra nghiệm thuộc miền thực hiện quyền.

> [!exm] Dạng: Tìm Điểm Hòa vốn và Giá Mục tiêu
> Nhà đầu tư mua Put cổ phiếu XYZ với $K=70$ USD, phí $p=5$ USD.
>
> 1. Tìm điểm hòa vốn.
> 2. Tính lãi lỗ khi $S_T=50$ USD.
> 3. Tìm $S_T$ để lãi ròng bằng $10$ USD, tức gấp đôi vốn phí ban đầu.
>
> Giải pháp:
>
> 1. Điểm hòa vốn:
>
> $$
> S_T^*=K-p=70-5=65\text{ USD}.
> $$
>
> 2. Khi $S_T=50<K$, Put được thực hiện:
>
> $$
> \Pi_{LP}=(70-50)-5=15\text{ USD}.
> $$
>
> 3. Đặt lợi nhuận mục tiêu bằng $10$:
>
> $$
> 70-S_T-5=10.
> $$
>
> Suy ra:
>
> $$
> S_T=55\text{ USD}.
> $$
>
> Vì $55<70$, nghiệm thuộc miền thực hiện quyền.

> [!obs] Dạng: Đầu cơ Giá lên hoặc Giá xuống
> Dự báo giá tăng thì mua Call; dự báo giá giảm thì mua Put.
>
> Xác định payoff tại giá dự kiến, trừ phí và tính tỷ suất sinh lời:
>
> $$
> R=\frac{\Pi}{\text{Phí ban đầu}}.
> $$
>
> Theo **Đòn bẩy Quyền chọn**, tỷ suất sinh lời có thể rất lớn dù giá tài sản cơ sở chỉ thay đổi một tỷ lệ nhỏ.

> [!exm] Dạng: Đầu cơ Giá lên hoặc Giá xuống
> Cổ phiếu Steelco hiện tại có giá $113$ USD.
>
> **Kịch bản 1: Đầu cơ giá lên.**
>
> Nhà đầu tư mua Call có $K=115$, phí $c=4$ USD.
>
> Điểm hòa vốn:
>
> $$
> S_T^*=115+4=119\text{ USD}.
> $$
>
> Nếu $S_T=121$:
>
> $$
> \Pi_{LC}=(121-115)-4=2\text{ USD}.
> $$
>
> Tỷ suất sinh lời:
>
> $$
> R=\frac24=50\%.
> $$
>
> Nếu $S_T=114$, Call OTM và nhà đầu tư lỗ $4$ USD.
>
> **Kịch bản 2: Đầu cơ giá xuống.**
>
> Nhà đầu tư mua Put có $K=110$, phí $p=2$ USD.
>
> Điểm hòa vốn:
>
> $$
> S_T^*=110-2=108\text{ USD}.
> $$
>
> Nếu $S_T=100$:
>
> $$
> \Pi_{LP}=(110-100)-2=8\text{ USD}.
> $$
>
> Tỷ suất sinh lời:
>
> $$
> R=\frac82=400\%.
> $$
>
> Hai vị thế đều giới hạn lỗ ở phí ban đầu nhưng có cấu trúc lợi nhuận khác nhau.

> [!obs] Dạng: Ngang giá Call–Put và Arbitrage
> Với quyền chọn kiểu Âu không cổ tức, tính giá hợp lý theo **Ngang giá Quyền chọn Mua – Bán**:
>
> $$
> P_0=C_0+PV(K)-S_0.
> $$
>
> So sánh giá thị trường với giá hợp lý. Nếu có sai lệch, áp dụng **Kinh doanh Chênh lệch giá Quyền chọn**: bán danh mục đắt, mua danh mục rẻ.

> [!exm] Dạng: Ngang giá Call–Put và Arbitrage
> Cổ phiếu ABC có $S_0=40$ USD. Call kiểu Âu có $K=40$ USD, kỳ hạn $T=1$ năm, giá $C_0=5$ USD. Lãi suất hiệu dụng năm $i=5\%$.
>
> 1. Tính giá hợp lý của Put.
> 2. Nếu Put thị trường có giá $4$ USD, xác định chiến lược arbitrage.
>
> Giải pháp:
>
> 1. Hiện giá của giá thực hiện:
>
> $$
> PV(K)=\frac{40}{1,05}\approx38,0952.
> $$
>
> Theo ngang giá:
>
> $$
> P_0=5+38,0952-40\approx3,0952\text{ USD}.
> $$
>
> 2. Put thị trường có giá $4>3,0952$, tức Put đang được định giá cao.
>
> Thực hiện:
> - Bán một Put, thu $4$ USD.
> - Mua một Call, trả $5$ USD.
> - Bán khống một cổ phiếu, thu $40$ USD.
> - Cho vay $38,0952$ USD để nhận $40$ USD tại đáo hạn.
>
> Dòng tiền ban đầu:
>
> $$
> 4-5+40-38,0952=0,9048\text{ USD}.
> $$
>
> Tại đáo hạn:
>
> $$
> \begin{aligned}
> X_T
> &=-(K-S_T)^++(S_T-K)^+-S_T+K\\
> &=0.
> \end{aligned}
> $$
>
> Do đó nhà đầu tư thu $0,9048$ USD ngay ban đầu mà không còn nghĩa vụ ròng tại đáo hạn, trong điều kiện thị trường lý tưởng.

> [!obs] Dạng: Định giá Quyền chọn bằng Black–Scholes
> Với quyền chọn kiểu Âu không cổ tức:
>
> 1. Xác định $S_0,K,\delta,\sigma,T$ và đổi thời gian về năm.
> 2. Tính $d_1,d_2$ theo **Công thức Black–Scholes**.
> 3. Tra $\Phi(d_1),\Phi(d_2)$ bằng bảng chuẩn tắc.
> 4. Tính giá Call hoặc Put; có thể dùng **Ngang giá Quyền chọn Mua – Bán** để suy ra giá Put.
>
> Độ biến động $\sigma$ phải được nhập dưới dạng thập phân và cùng cơ sở thời gian với $T$.

> [!exm] Dạng: Định giá Quyền chọn bằng Black–Scholes
> Xét Call kiểu Âu với:
>
> $$
> S_0=50,\quad K=49,\quad \delta=0,07,\quad
> \sigma=0,30,\quad T=0,545.
> $$
>
> Giải pháp:
>
> 1. Tính $d_1$:
>
> $$
> \begin{aligned}
> d_1
> &=\frac{\ln(50/49)+(0,07+0,30^2/2)\times0,545}
> {0,30\sqrt{0,545}}\\
> &\approx0,3742.
> \end{aligned}
> $$
>
> 2. Tính $d_2$:
>
> $$
> d_2=d_1-0,30\sqrt{0,545}\approx0,1527.
> $$
>
> 3. Tra bảng chuẩn:
>
> $$
> \Phi(d_1)\approx0,6459,\qquad
> \Phi(d_2)\approx0,5607.
> $$
>
> 4. Giá Call:
>
> $$
> \begin{aligned}
> C_0
> &=50(0,6459)-49e^{-0,07\times0,545}(0,5607)\\
> &\approx5,85\text{ USD}.
> \end{aligned}
> $$
>
> Delta của Call:
>
> $$
> \Delta_C=\Phi(d_1)\approx0,6459.
> $$
>
> Khi giá cổ phiếu tăng khoảng $1$ USD và các yếu tố khác không đổi, giá Call tăng xấp xỉ $0,6459$ USD theo **Delta Quyền chọn**.

> [!obs] Dạng: Đòn bẩy Quyền chọn so với Mua Cổ phiếu
> So sánh hai phương án:
>
> 1. Mua trực tiếp $M$ cổ phiếu: vốn ban đầu $MS_0$, lãi lỗ $M(S_T-S_0)$.
> 2. Mua một Call đại diện cho $M$ cổ phiếu: vốn ban đầu $Mc$, lãi lỗ $M[\max(S_T-K,0)-c]$.
>
> Tính tỷ suất sinh lời bằng lãi lỗ chia cho vốn ban đầu của từng phương án.

> [!exm] Dạng: Đòn bẩy Quyền chọn so với Mua Cổ phiếu
> Giá cổ phiếu hiện tại $S_0=100$ USD. So sánh mua $100$ cổ phiếu với mua một Call có $K=100$, phí $c=5$ USD/cổ phiếu, hệ số nhân $M=100$.
>
> Vốn ban đầu:
>
> $$
> I_{\text{stock}}=100\times100=10{,}000\text{ USD}.
> $$
>
> $$
> I_{\text{call}}=100\times5=500\text{ USD}.
> $$
>
> Nếu giá tăng lên $110$:
>
> $$
> \Pi_{\text{stock}}=100(110-100)=1{,}000,
> \quad R_{\text{stock}}=10\%.
> $$
>
> $$
> \Pi_{\text{call}}=100[(110-100)-5]=500,
> \quad R_{\text{call}}=100\%.
> $$
>
> Nếu giá giảm về $90$:
>
> $$
> \Pi_{\text{stock}}=100(90-100)=-1{,}000,
> \quad R_{\text{stock}}=-10\%.
> $$
>
> $$
> \Pi_{\text{call}}=100(0-5)=-500,
> \quad R_{\text{call}}=-100\%.
> $$
>
> Quyền chọn khuếch đại tỷ suất sinh lời nhưng cũng có thể làm mất toàn bộ vốn phí ban đầu.

> [!obs] Dạng: Phòng ngừa bằng Covered Call
> Khi nhà đầu tư nắm cổ phiếu và dự báo giá đi ngang hoặc giảm nhẹ, bán Call tương ứng để thu phí.
>
> Áp dụng **Bán Quyền chọn Mua Có Bảo đảm**:
>
> $$
> \Pi_{CC}=S_T-S_0+c-\max(S_T-K,0).
> $$
>
> So sánh với lãi lỗ của việc chỉ nắm cổ phiếu là $S_T-S_0$.

> [!exm] Dạng: Phòng ngừa bằng Covered Call
> Quỹ hưu trí Portland nắm cổ phiếu Steelco ở giá $S_0=112$ USD. Quỹ bán Call với $K=110$ USD và nhận phí $c=5$ USD.
>
> **Kịch bản 1:** Giá giảm về $S_T=104$.
>
> Không phòng ngừa:
>
> $$
> \Pi_{\text{stock}}=104-112=-8\text{ USD}.
> $$
>
> Covered Call:
>
> $$
> \Pi_{CC}=104-112+5-0=-3\text{ USD}.
> $$
>
> **Kịch bản 2:** Giá tăng lên $S_T=120$.
>
> Không phòng ngừa:
>
> $$
> \Pi_{\text{stock}}=120-112=8\text{ USD}.
> $$
>
> Covered Call:
>
> $$
> \Pi_{CC}=120-112+5-(120-110)=3\text{ USD}.
> $$
>
> Phí $5$ USD giúp giảm lỗ khi giá giảm, nhưng lợi nhuận bị chặn ở $3$ USD khi giá tăng vượt $K$.

> [!obs] Dạng: Phòng ngừa bằng Protective Put
> Khi nắm cổ phiếu và lo ngại giá giảm mạnh nhưng vẫn muốn hưởng lợi nếu giá tăng, mua Put để bảo vệ danh mục.
>
> Áp dụng **Quyền chọn Bán Bảo vệ**:
>
> $$
> \Pi_{PP}=S_T-S_0+\max(K-S_T,0)-p.
> $$
>
> Mức lỗ tối đa được xác định tại vùng $S_T<K$, nơi giá trị danh mục được bảo vệ ở mức $K$.

> [!exm] Dạng: Phòng ngừa bằng Protective Put
> Nhà đầu tư mua cổ phiếu ở giá $S_0=100$ USD và mua Put có $K=95$ USD, phí $p=2$ USD.
>
> **Kịch bản 1:** Giá giảm về $S_T=50$.
>
> $$
> \Pi_{PP}=50-100+(95-50)-2=-7\text{ USD}.
> $$
>
> **Kịch bản 2:** Giá tăng lên $S_T=150$.
>
> $$
> \Pi_{PP}=150-100+0-2=48\text{ USD}.
> $$
>
> Mức lỗ tối đa:
>
> $$
> L_{\max}=100-95+2=7\text{ USD}.
> $$
>
> Chiến lược bảo vệ giá trị danh mục trước biến động giảm sâu, đồng thời giữ khả năng hưởng lợi khi giá tăng.

> [!obs] Dạng: Lựa chọn Quyền chọn để Phòng ngừa Rủi ro
> Xác định trước tài sản hoặc dòng tiền cần bảo vệ và chiều biến động bất lợi:
>
> 1. **Khoản phải thu ngoại tệ:** Lo ngại ngoại tệ giảm giá, mua Put ngoại tệ.
> 2. **Khoản phải trả ngoại tệ:** Lo ngại ngoại tệ tăng giá, mua Call ngoại tệ.
> 3. **Danh mục cổ phiếu:** Lo ngại thị trường giảm, mua Put chỉ số.
> 4. **Danh mục trái phiếu:** Lo ngại lãi suất tăng làm giá trái phiếu giảm, mua Put trên HĐTL trái phiếu.
>
> Người mua quyền chọn trả phí để thiết lập mức bảo vệ, nhưng vẫn có thể hưởng lợi nếu thị trường biến động thuận lợi.

> [!exm] Dạng: Lựa chọn Quyền chọn để Phòng ngừa Rủi ro
> Xét ba tình huống:
>
> 1. Nhà đầu cơ dự báo cổ phiếu công nghệ tăng mạnh sau báo cáo quý, vốn hạn chế và không muốn chịu rủi ro ký quỹ.
> 2. Doanh nghiệp xuất khẩu gạo sẽ nhận $2$ triệu USD sau $90$ ngày, lo ngại USD giảm giá so với VND.
> 3. Quỹ hưu trí nắm danh mục cổ phiếu $500$ tỷ đồng, lo ngại thị trường giảm mạnh nhưng không thể bán danh mục.
>
> Giải pháp:
>
> 1. Nhà đầu cơ mua Call cổ phiếu công nghệ. Lỗ tối đa bằng tổng phí Call; điểm hòa vốn mỗi cổ phiếu là $K+c$.
>
> 2. Doanh nghiệp xuất khẩu mua Put USD/VND với quy mô danh nghĩa tương ứng $2$ triệu USD. Nếu tỷ giá giảm dưới $K$, quyền chọn giúp bảo vệ mức tỷ giá bán; nếu tỷ giá tăng, doanh nghiệp có thể bỏ quyền và bán USD theo giá thị trường.
>
> 3. Quỹ hưu trí mua Put trên chỉ số có mức tương quan phù hợp với danh mục. Nếu chỉ số giảm mạnh, payoff của Put bù đắp một phần tổn thất danh mục. Mức bảo vệ thực tế phụ thuộc vào giá thực hiện, số hợp đồng và rủi ro sai lệch giữa danh mục với chỉ số.
>
> Trong cả ba trường hợp, không thể tính chính xác điểm hòa vốn hoặc tổng phí nếu chưa biết giá thực hiện, phí quyền chọn và quy mô hợp đồng.

> [!obs] Dạng: Cấu trúc Vốn và Quyền chọn Vỡ nợ
> Với giá trị tài sản doanh nghiệp $V_T$ và nghĩa vụ nợ $D$, áp dụng **Vốn Cổ phần như Quyền chọn Mua** và **Nợ Rủi ro và Quyền chọn Vỡ nợ**:
>
> $$
> E_T=(V_T-D)^+,\qquad
> B_T=\min(V_T,D).
> $$
>
> Xét riêng hai miền $V_T>D$ và $V_T\le D$ để xác định phần giá trị thuộc cổ đông và chủ nợ.

> [!exm] Dạng: Cấu trúc Vốn và Quyền chọn Vỡ nợ
> Doanh nghiệp có nghĩa vụ nợ $D=100$ triệu USD đáo hạn tại $T$. Xét hai kịch bản giá trị tài sản:
>
> 1. $V_T=140$ triệu USD.
> 2. $V_T=70$ triệu USD.
>
> Giải pháp:
>
> Kịch bản 1:
>
> $$
> E_T=\max(140-100,0)=40,
> \qquad B_T=\min(140,100)=100.
> $$
>
> Kịch bản 2:
>
> $$
> E_T=\max(70-100,0)=0,
> \qquad B_T=\min(70,100)=70.
> $$
>
> Trong kịch bản thứ hai, cổ đông mất toàn bộ vốn cổ phần nhưng không phải trả thêm $30$ triệu USD; chủ nợ chịu tổn thất $30$ triệu USD.
>
> Đây là minh họa trực tiếp cho cấu trúc payoff bất đối xứng của vốn cổ phần.

> [!obs] Dạng: Đánh giá Quyền chọn Thực
> Khi dự án có quyền trì hoãn hoặc từ bỏ, cần phân biệt:
>
> 1. NPV tĩnh: Giá trị dự án nếu quyết định đầu tư được thực hiện ngay theo kế hoạch cố định.
> 2. Giá trị quyền chọn thực: Giá trị của khả năng điều chỉnh quyết định khi thông tin mới xuất hiện.
>
> Với quyền đầu tư tại $T$:
>
> $$
> X_T=\max(V_T-K,0).
> $$
>
> Nếu phải trả phí ban đầu $c_0$ để giữ quyền, giá trị ròng của cơ hội được xác định bằng giá trị hiện tại của payoff quyền chọn trừ $c_0$. Không thể kết luận định lượng chỉ từ NPV tĩnh nếu thiếu phân phối giá trị dự án hoặc các kịch bản có xác suất.

> [!exm] Dạng: Đánh giá Quyền chọn Thực
> Công ty Exoff Oil có cơ hội khai thác dầu:
>
> - Phí giữ quyền khai thác trong một năm: $10{,}000$ USD.
> - Chi phí khoan nếu quyết định triển khai: $500{,}000$ USD.
> - NPV tĩnh của phương án khoan ngay: $-110{,}000$ USD.
>
> Giải pháp:
>
> Nếu khoan ngay, dự án có NPV âm nên không hấp dẫn theo tiêu chuẩn NPV tĩnh.
>
> Nếu mua quyền chờ một năm, công ty chỉ khoan khi giá trị dự án tại thời điểm quyết định vượt chi phí khoan.
>
> Gọi $V_T$ là giá trị kinh tế của dự án khai thác tại thời điểm $T=1$ năm. Payoff của quyền đầu tư:
>
> $$
> X_T=\max(V_T-500{,}000,0).
> $$
>
> Giá trị ròng tại thời điểm hiện tại, dưới giả thiết định giá trung hòa rủi ro thích hợp:
>
> $$
> NPV_{\text{option}}
> =e^{-\delta T}\mathbb E^{\mathbb Q}[X_T]-10{,}000.
> $$
>
> Nếu giá dầu tăng đủ mạnh, công ty thực hiện quyền khoan. Nếu giá dầu giảm, công ty từ bỏ và chỉ mất phí giữ quyền.
>
> Giá trị quyền chọn tăng khi khả năng xuất hiện những kịch bản thuận lợi lớn hơn, trong khi tổn thất do quyết định không triển khai được giới hạn ở phí đã trả.
>
> Với dữ kiện hiện có, chưa thể tính giá trị quyền chọn thực bằng số hoặc khẳng định chắc chắn $NPV_{\text{option}}>0$. Cần thêm thông tin về các kịch bản giá trị dự án và xác suất hoặc mô hình định giá tương ứng.

# Thị trường Hoán đổi (Swaps Market)

## Khái niệm, Phân loại và Cơ chế Giao dịch

> [!def] Hợp đồng Hoán đổi (Swap Contract)
> Hợp đồng Hoán đổi (Swap) là thỏa thuận tài chính giữa hai bên nhằm trao đổi các chuỗi dòng tiền trong tương lai theo một công thức xác định trước, dựa trên một **vốn gốc danh nghĩa (Notional Principal)** $NP$ trong một khoảng thời gian nhất định.
>
> **Toàn cảnh phân loại qua lăng kính 5W1H:**
> - **What (Tài sản cơ sở?):** Dòng tiền lãi suất (Interest Rate Swaps), đồng tiền (Currency Swaps), tỷ suất sinh lời chỉ số/cổ phiếu (Equity Swaps), hàng hóa hoặc rủi ro tín dụng (Credit Default Swaps).
> - **Where (Giao dịch ở đâu?):** Chủ yếu giao dịch trên thị trường phi tập trung (OTC) giữa các định chế tài chính, doanh nghiệp và nhà tạo lập thị trường / trung gian hoán đổi (Swap Dealers), hoặc qua thanh toán bù trừ tập trung đối với các hợp đồng chuẩn hóa.
> - **When (Thời hạn và thanh toán?):** Kỳ hạn đa kỳ (thường thanh toán định kỳ $3$, $6$ hoặc $12$ tháng/lần) kéo dài đến ngày đáo hạn $T$.
> - **Why (Mục đích?):** Chuyển đổi cơ cấu chi phí nợ hoặc thu nhập tài sản (từ thả nổi sang cố định hoặc ngược lại), phòng ngừa rủi ro lãi suất/tỷ giá/tín dụng, khai thác lợi thế so sánh và đầu cơ hướng biến động lãi suất.
> - **How (Cơ chế vận hành?):** Với hoán đổi lãi suất, vốn gốc danh nghĩa $NP$ không được trao đổi thực tế mà chỉ dùng làm căn cứ tính lãi; các khoản thanh toán được thực hiện theo cơ chế bù trừ ròng (Netting Out) định kỳ.

> [!def] Phân loại Hợp đồng Hoán đổi và Công cụ Liên quan
> 1. **Hoán đổi Lãi suất Cơ bản (Plain Vanilla Interest Rate Swap):** Hai bên trao đổi dòng tiền lãi tính trên cùng vốn gốc danh nghĩa $NP$: một bên trả lãi suất cố định $R_{\text{fix}}$ và nhận lãi suất thả nổi $R_{\text{flt}}$ (theo chỉ số tham chiếu như LIBOR hoặc chuẩn thay thế có tài sản đảm bảo như SOFR), bên còn lại thực hiện chiều ngược lại.
> 2. **Hoán đổi Tiền tệ (Currency Swap):** Hợp đồng trao đổi cả gốc và lãi bằng hai đồng tiền khác nhau, dùng để phòng ngừa rủi ro tỷ giá dài hạn hoặc tái cấu trúc nợ nhằm tận dụng lợi thế so sánh ở thị trường vốn nước ngoài.
> 3. **Hoán đổi Kỳ hạn và Quyền chọn (Forward Swaps & Option Swaps):** Gồm *Forward Swap* (thỏa thuận ký hôm nay nhưng bắt đầu trao đổi lãi suất tại một thời điểm trong tương lai), *Callable Swap* (bên trả cố định có quyền chấm dứt sớm khi lãi suất giảm) và *Putable Swap* (bên trả thả nổi có quyền chấm dứt sớm khi lãi suất tăng).
> 4. **Các biến thể hoán đổi khác:** Gồm *Equity Swap* (đổi lãi suất lấy tỷ suất sinh lời của chỉ số cổ phiếu), *Rate-Capped Swap* (giới hạn trần cho lãi suất thả nổi), *Extendable Swap* (cho phép gia hạn) và *Zero-Coupon-for-Floating Swap* (bên cố định trả một lần khi đáo hạn).
> 5. **Hoán đổi Rủi ro Tín dụng (Credit Default Swap - CDS):** Hợp đồng bảo hiểm rủi ro vỡ nợ của một công cụ nợ; bên mua trả phí định kỳ để được bên bán bồi thường mệnh giá tổn thất khi xảy ra sự kiện tín dụng (vỡ nợ).

> [!def] Cơ chế Thanh toán Ròng, Trung gian và Khung Pháp lý ISDA
> 1. **Thanh toán bù trừ ròng (Netting Out):** Tại mỗi kỳ thanh toán, hai bên không chuyển qua lại toàn bộ hai khoản lãi riêng biệt mà chỉ thanh toán phần chênh lệch ròng.
> 2. **Vai trò Swap Dealer:** Các ngân hàng đầu tư/thương mại đóng vai trò trung gian kết nối đối tác hai chiều, bảo đảm thanh khoản và hưởng chênh lệch giá mua–bán (bid–ask spread).
> 3. **Khung pháp lý ISDA:** Giao dịch swap OTC thường tuân theo *ISDA Master Agreement*, áp dụng cơ chế *Close-out Netting* (gộp và bù trừ toàn bộ các hợp đồng đang mở thành một khoản ròng duy nhất nếu một bên vỡ nợ) và *Credit Support Annex (CSA)* (quy định ký quỹ tài sản bảo đảm hằng ngày).

## Cấu trúc Dòng tiền và Lãi lỗ

> [!thm] Dòng tiền Ròng của Hoán đổi Lãi suất Cơ bản
> Xét một kỳ thanh toán của hoán đổi lãi suất với vốn gốc danh nghĩa $NP$, lãi suất cố định $R_{\text{fix}}$ và lãi suất thả nổi kỳ đó là $R_{\text{flt}}$ (cùng quy ước kỳ hạn).
>
> 1. Dòng tiền ròng của bên **trả cố định – nhận thả nổi**:
>
> $$
> CF_{\text{net, fix-payer}} = NP \cdot (R_{\text{flt}} - R_{\text{fix}}).
> $$
>
> 2. Dòng tiền ròng của bên **trả thả nổi – nhận cố định**:
>
> $$
> CF_{\text{net, flt-payer}} = NP \cdot (R_{\text{fix}} - R_{\text{flt}}) = -CF_{\text{net, fix-payer}}.
> $$
>
> Hai phía có dòng tiền ròng đối nhau qua từng kỳ, nên hoán đổi lãi suất thuần túy là một trò chơi tổng bằng không giữa hai đối tác (trước chênh lệch của trung gian).

> [!prf]
> Tại kỳ thanh toán, bên trả cố định – nhận thả nổi nhận khoản lãi thả nổi $NP \cdot R_{\text{flt}}$ và chi trả khoản lãi cố định $NP \cdot R_{\text{fix}}$ trên cùng vốn gốc danh nghĩa $NP$. Dòng tiền ròng của vị thế này là:
>
> $$
> CF_{\text{net, fix-payer}} = NP \cdot R_{\text{flt}} - NP \cdot R_{\text{fix}} = NP \cdot (R_{\text{flt}} - R_{\text{fix}}).
> $$
>
> Bên đối ứng nhận $NP \cdot R_{\text{fix}}$ và trả $NP \cdot R_{\text{flt}}$, cho dòng tiền ròng $NP \cdot (R_{\text{fix}} - R_{\text{flt}}) = -CF_{\text{net, fix-payer}}$. Tổng dòng tiền hai phía bằng $0$.

> [!thm] Chuyển đổi Chi phí Nợ và Lợi suất Tài sản bằng Hoán đổi
> Xét một chủ thể có khoản nợ (hoặc tài sản) gốc danh nghĩa $NP$ gắn với lãi suất thả nổi $R_{\text{flt}} + s_0$ (với biên độ cố định $s_0$) và tham gia hợp đồng hoán đổi trả cố định $R_{\text{fix}}$, nhận thả nổi $R_{\text{flt}} + s_1$ trên cùng gốc $NP$.
>
> 1. **Chuyển đổi nợ thả nổi sang nợ cố định:** Chi phí lãi suất cố định hiệu dụng sau hoán đổi là:
>
> $$
> R_{\text{eff, debt}} = R_{\text{fix}} + (s_0 - s_1),
> $$
>
> và chi phí lãi ròng mỗi kỳ là $NP \cdot R_{\text{eff, debt}}$.
> 2. **Chuyển đổi tài sản thả nổi sang tài sản cố định:** Nếu chủ thể sở hữu tài sản sinh lợi suất $R_{\text{flt}} + s_0$ và tham gia hoán đổi nhận cố định $R_{\text{fix}}$, trả thả nổi $R_{\text{flt}} + s_1$, lợi suất cố định hiệu dụng thu được là $R_{\text{eff, asset}} = R_{\text{fix}} + (s_0 - s_1)$.

> [!prf]
> 1. Cộng gộp các thành phần lãi suất của khoản nợ thả nổi và hợp đồng hoán đổi (dấu âm biểu thị dòng tiền chi ra, dấu dương biểu thị dòng tiền thu vào):
>
> $$
> -(R_{\text{flt}} + s_0) + (R_{\text{flt}} + s_1) - R_{\text{fix}} = -\left[R_{\text{fix}} + (s_0 - s_1)\right].
> $$
>
> Thành phần biến động ngẫu nhiên $R_{\text{flt}}$ triệt tiêu hoàn toàn, để lại mức chi phí lãi suất cố định hiệu dụng $R_{\text{eff, debt}} = R_{\text{fix}} + (s_0 - s_1)$.
>
> 2. Lập luận đối xứng cho tài sản sinh lãi thả nổi kết hợp hoán đổi nhận cố định – trả thả nổi:
>
> $$
> +(R_{\text{flt}} + s_0) - (R_{\text{flt}} + s_1) + R_{\text{fix}} = R_{\text{fix}} + (s_0 - s_1).
> $$

## Định giá và Nguyên lý Định giá Hoán đổi

> [!thm] Định giá Hoán đổi Lãi suất theo Danh mục Trái phiếu
> Dưới **Nguyên lý Không kinh doanh Chênh lệch giá**, một hoán đổi lãi suất tương đương với một danh mục gồm hai trái phiếu cùng vốn gốc danh nghĩa $NP$ và cùng kỳ hạn đáo hạn $T$: một trái phiếu lãi suất cố định và một trái phiếu lãi suất thả nổi.
>
> Giá trị vị thế của bên **nhận cố định – trả thả nổi** tại thời điểm định giá là:
>
> $$
> V_{\text{swap}} = B_{\text{fix}} - B_{\text{flt}},
> $$
>
> trong đó $B_{\text{fix}}$ là hiện giá của trái phiếu cố định (chiết khấu bằng đường cong giao ngay theo **Hàm chiết khấu (Discount Function)**) và $B_{\text{flt}}$ là hiện giá của trái phiếu thả nổi. Ngược lại, giá trị vị thế của bên **trả cố định – nhận thả nổi** là $B_{\text{flt}} - B_{\text{fix}}$.
>
> Tại thời điểm khởi tạo ($t = 0$), lãi suất hoán đổi cân bằng được xác lập sao cho $V_{\text{swap}} = 0$ (tức $B_{\text{fix}} = B_{\text{flt}}$).

> [!prf]
> Tại thời điểm đáo hạn $T$, việc bổ sung thêm khoản trao đổi gốc danh nghĩa $NP$ ở cả hai chiều không làm thay đổi dòng tiền ròng của hoán đổi vì $+NP - NP = 0$. Khi đó:
> - Chuỗi dòng tiền nhận vào (lãi cố định định kỳ + $NP$ tại $T$) trùng khớp hoàn toàn với dòng tiền của một trái phiếu lãi suất cố định có giá trị hiện tại $B_{\text{fix}}$.
> - Chuỗi dòng tiền chi ra (lãi thả nổi định kỳ + $NP$ tại $T$) trùng khớp hoàn toàn với dòng tiền của một trái phiếu lãi suất thả nổi có giá trị hiện tại $B_{\text{flt}}$.
>
> Theo **Mô hình Dòng tiền Cốt lõi** và **Nguyên lý Không kinh doanh Chênh lệch giá**, giá trị hiện tại của vị thế nhận cố định – trả thả nổi bằng hiệu giá trị hai trái phiếu thành phần: $V_{\text{swap}} = B_{\text{fix}} - B_{\text{flt}}$. Tại thời điểm khởi tạo hợp lý, hợp đồng được định giá hòa vốn nên $V_{\text{swap}} = 0$.

> [!prp] Độ nhạy của Giá trị Hoán đổi theo Biến động Lãi suất
> Với vị thế **nhận cố định – trả thả nổi** ($V_{\text{swap}} = B_{\text{fix}} - B_{\text{flt}}$):
> 1. Ngay sau kỳ đặt lại lãi suất thả nổi, giá trái phiếu thả nổi $B_{\text{flt}}$ quay về ngang bằng vốn gốc danh nghĩa $NP$, nên thời lượng của $B_{\text{flt}}$ rất ngắn (chỉ bằng thời gian đến kỳ đặt lại lãi suất kế tiếp), trong khi $B_{\text{fix}}$ có thời lượng dài theo kỳ hạn còn lại của hoán đổi.
> 2. Khi mặt bằng lãi suất thị trường **giảm**, $B_{\text{fix}}$ tăng mạnh hơn $B_{\text{flt}}$, làm $V_{\text{swap}} > 0$ (bên nhận cố định có lãi).
> 3. Khi mặt bằng lãi suất thị trường **tăng**, $B_{\text{fix}}$ giảm mạnh hơn $B_{\text{flt}}$, làm $V_{\text{swap}} < 0$ (bên trả cố định có lãi).

## Chiến lược Phòng ngừa Rủi ro, Lợi thế So sánh và Công cụ Liên quan

> [!thm] Lợi ích Chi phí từ Lợi thế So sánh (Quality Spread Differential - QSD)
> Xét hai chủ thể $A$ và $B$ có khả năng tiếp cận hai thị trường vốn (cố định và thả nổi) với mức lãi suất đi vay trực tiếp lần lượt là $(R_{\text{fix}, A},\, R_{\text{flt}} + s_A)$ và $(R_{\text{fix}, B},\, R_{\text{flt}} + s_B)$. Gọi chênh lệch lãi suất giữa $B$ và $A$ trên từng thị trường là:
>
> $$
> \Delta_{\text{fix}} = R_{\text{fix}, B} - R_{\text{fix}, A}, \qquad \Delta_{\text{flt}} = s_B - s_A.
> $$
>
> Nếu $\Delta_{\text{fix}} \ne \Delta_{\text{flt}}$, hai bên có thể giảm tổng chi phí đi vay bằng cách phân công mỗi bên vay ở thị trường mà mình có lợi thế tương đối lớn hơn rồi hoán đổi nghĩa vụ lãi cho nhau. Tổng mức tiết kiệm chi phí gộp (QSD) đạt được là:
>
> $$
> \text{QSD} = |\Delta_{\text{fix}} - \Delta_{\text{flt}}|.
> $$
>
> Nếu giao dịch thông qua trung gian hưởng biên phí $f_{\text{dealer}}$, phần tiết kiệm ròng chia cho hai bên là $\text{QSD} - f_{\text{dealer}}$.

> [!prf]
> Giả sử $A$ có xếp hạng tín dụng cao hơn ($R_{\text{fix}, A} < R_{\text{fix}, B}$ và $s_A < s_B$) và có lợi thế tương đối lớn hơn ở thị trường cố định ($\Delta_{\text{fix}} > \Delta_{\text{flt}} > 0$).
> - **Phương án không hoán đổi** ($A$ muốn vay thả nổi, $B$ muốn vay cố định): Tổng chi phí lãi của hai bên là $(R_{\text{flt}} + s_A) + R_{\text{fix}, B}$.
> - **Phương án có hoán đổi** ($A$ vay cố định $R_{\text{fix}, A}$, $B$ vay thả nổi $R_{\text{flt}} + s_B$, rồi hoán đổi): Tổng chi phí lãi gốc của hai bên là $R_{\text{fix}, A} + (R_{\text{flt}} + s_B)$ (vì dòng tiền hoán đổi nội bộ giữa hai bên triệt tiêu nhau).
>
> Lấy tổng chi phí phương án đầu trừ phương án sau:
>
> $$
> \begin{aligned}
> \text{QSD}
> &= \left[(R_{\text{flt}} + s_A) + R_{\text{fix}, B}\right] - \left[R_{\text{fix}, A} + (R_{\text{flt}} + s_B)\right] \\
> &= (R_{\text{fix}, B} - R_{\text{fix}, A}) - (s_B - s_A) = \Delta_{\text{fix}} - \Delta_{\text{flt}}.
> \end{aligned}
> $$
>
> Trường hợp $\Delta_{\text{flt}} > \Delta_{\text{fix}}$ chứng minh đối xứng bằng cách đảo vai trò hai thị trường, thu được $\text{QSD} = |\Delta_{\text{fix}} - \Delta_{\text{flt}}|$.

> [!prp] Ứng dụng Quản trị Tài sản – Nợ (ALM) bằng Hoán đổi
> 1. **Định chế tài chính huy động ngắn hạn, cho vay dài hạn:** Huy động vốn thả nổi và cho vay cố định nên chịu rủi ro khi lãi suất tăng; sử dụng hoán đổi *trả cố định – nhận thả nổi* để bù đắp chi phí vốn tăng thêm.
> 2. **Định chế tài chính huy động dài hạn, cho vay thả nổi:** Huy động vốn cố định và cho vay thả nổi nên chịu rủi ro khi lãi suất giảm; sử dụng hoán đổi *nhận cố định – trả thả nổi* để bảo vệ biên lãi ròng.
> 3. **Quản trị rủi ro tín dụng bằng CDS:** Nhà đầu tư nắm giữ trái phiếu doanh nghiệp có thể mua CDS để chuyển giao rủi ro vỡ nợ sang bên bán bảo vệ tín dụng, biến danh mục trái phiếu rủi ro thành vị thế tương đương trái phiếu phi rủi ro sau khi trừ phí CDS.

> [!def] Trần Lãi suất (Interest Rate Cap), Sàn Lãi suất (Floor) và Khung Lãi suất (Collar)
> 1. **Trần lãi suất (Cap):** Hợp đồng bảo vệ người đi vay lãi suất thả nổi trước rủi ro lãi suất tăng vượt mức trần $R_{\text{cap}}$. Bên mua trả phí ban đầu; tại mỗi kỳ, nếu lãi suất thị trường $R_{\text{mkt}} > R_{\text{cap}}$, bên bán thanh toán khoản chênh lệch trên vốn gốc danh nghĩa $NP$:
>
> $$
> CF_{\text{cap}} = NP \cdot \max(R_{\text{mkt}} - R_{\text{cap}}, 0).
> $$
>
> 2. **Sàn lãi suất (Floor):** Hợp đồng bảo vệ người cho vay hoặc bên nhận lãi thả nổi trước rủi ro lãi suất giảm dưới mức sàn $R_{\text{floor}}$. Bên mua trả phí ban đầu; tại mỗi kỳ, nếu $R_{\text{mkt}} < R_{\text{floor}}$, bên bán thanh toán phần chênh lệch thiếu hụt:
>
> $$
> CF_{\text{floor}} = NP \cdot \max(R_{\text{floor}} - R_{\text{mkt}}, 0).
> $$
>
> 3. **Khung lãi suất (Collar):** Chiến lược kết hợp **mua Cap** (ở mức trần $R_{\text{cap}}$) và **bán Floor** (ở mức sàn $R_{\text{floor}} < R_{\text{cap}}$) để giữ chi phí đi vay dao động trong khoảng $[R_{\text{floor}}, R_{\text{cap}}]$, đồng thời dùng phí thu được từ bán Floor để giảm chi phí mua Cap.

## Các Loại Rủi ro khi Giao dịch Hoán đổi

> [!def] Phân loại Rủi ro Giao dịch Hoán đổi
> 1. **Rủi ro tín dụng đối tác (Counterparty Credit Risk):** Rủi ro đối tác vỡ nợ và không thực hiện nghĩa vụ thanh toán hoán đổi. Nhờ cơ chế thanh toán bù trừ ròng (Netting) và đóng sổ bù trừ (Close-out Netting), mức tổn thất tiềm tàng chỉ bằng giá trị thay thế ròng của hợp đồng (thấp hơn nhiều so với toàn bộ vốn gốc danh nghĩa $NP$), nhưng vẫn đáng kể trên thị trường OTC không có tài sản bảo đảm.
> 2. **Rủi ro cơ sở (Basis Risk):** Chỉ số lãi suất thả nổi tham chiếu trong hợp đồng hoán đổi (ví dụ LIBOR hoặc SOFR) không biến động đồng pha hoàn toàn với chi phí huy động vốn hoặc lãi suất cho vay thực tế của chủ thể phòng ngừa.
> 3. **Rủi ro thị trường (Market Risk):** Giá trị hiện tại của hợp đồng hoán đổi ($V_{\text{swap}}$) biến động theo sự dịch chuyển của đường cong lãi suất (hoặc tỷ giá, giá cổ phiếu trong các loại swap tương ứng).
> 4. **Rủi ro quốc gia (Sovereign Risk):** Rủi ro chính phủ nước sở tại áp đặt kiểm soát vốn, thay đổi quy định pháp lý hoặc ngăn cấm việc chuyển tiền thanh toán hoán đổi xuyên biên giới.

## Các Dạng Bài Tập Tiêu Biểu Thị trường Hoán đổi

> [!obs] Dạng: Dòng tiền Ròng của Hoán đổi Lãi suất Cơ bản (Plain Vanilla Swap)
> Xác định phía giao dịch của từng bên, vốn gốc danh nghĩa $NP$ và mức lãi suất ở từng kỳ theo **Dòng tiền Ròng của Hoán đổi Lãi suất Cơ bản**.
>
> Tại mỗi kỳ thanh toán, tính dòng tiền ròng từ góc nhìn của chủ thể được hỏi:
>
> $$
> CF_{\text{net}} = NP \cdot (R_{\text{nhận}} - R_{\text{trả}}).
> $$
>
> Dấu dương biểu thị khoản tiền nhận ròng; dấu âm biểu thị khoản tiền phải trả ròng. Dòng tiền của đối tác luôn cùng độ lớn và ngược dấu.

> [!exm] Dạng: Dòng tiền Ròng của Hoán đổi Lãi suất Cơ bản (Plain Vanilla Swap)
> Công ty Bảo hiểm Cleveland vừa ký hợp đồng hoán đổi lãi suất cơ bản kỳ hạn $3$ năm với vốn gốc danh nghĩa $NP = 50$ triệu USD, trao đổi khoản trả cố định $8\%$/năm lấy khoản nhận thả nổi $\text{LIBOR} + 1\%$/năm. Dự báo $\text{LIBOR}$ cuối ba năm tới lần lượt là $7\%$, $9\%$ và $10\%$.
>
> 1. Xác định dòng tiền ròng hằng năm mà Cleveland nhận được (hoặc phải trả).
> 2. Xác định dòng tiền ròng hằng năm của đối tác trong giao dịch hoán đổi này.
>
> Giải pháp:
>
> Lãi suất nhận hằng năm của Cleveland là $R_{\text{nhận}} = \text{LIBOR} + 1\%$, lãi suất trả cố định là $R_{\text{trả}} = 8\%$.
>
> 1. **Dòng tiền ròng của Cleveland:**
>    - **Cuối năm 1 ($\text{LIBOR} = 7\%$):**
>
> $$
> CF_{\text{net}, 1} = 50{,}000{,}000 \times [(7\% + 1\%) - 8\%] = 0 \text{ USD}.
> $$
>
>    - **Cuối năm 2 ($\text{LIBOR} = 9\%$):**
>
> $$
> CF_{\text{net}, 2} = 50{,}000{,}000 \times [(9\% + 1\%) - 8\%] = 50{,}000{,}000 \times 2\% = +1{,}000{,}000 \text{ USD (nhận ròng)}.
> $$
>
>    - **Cuối năm 3 ($\text{LIBOR} = 10\%$):**
>
> $$
> CF_{\text{net}, 3} = 50{,}000{,}000 \times [(10\% + 1\%) - 8\%] = 50{,}000{,}000 \times 3\% = +1{,}500{,}000 \text{ USD (nhận ròng)}.
> $$
>
> 2. **Dòng tiền ròng của đối tác:** Đối xứng ngược dấu với Cleveland:
>    - Cuối năm 1: $0$ USD.
>    - Cuối năm 2: $-1{,}000{,}000$ USD (trả ròng $1$ triệu USD).
>    - Cuối năm 3: $-1{,}500{,}000$ USD (trả ròng $1{,}5$ triệu USD).

> [!obs] Dạng: Chuyển đổi Chi phí Nợ Thả nổi sang Cố định bằng Swap
> Áp dụng **Chuyển đổi Chi phí Nợ và Lợi suất Tài sản bằng Hoán đổi**: viết biểu thức các dòng lãi suất của khoản vay gốc và các chân của hợp đồng hoán đổi trên cùng gốc danh nghĩa $NP$.
>
> Triệt tiêu thành phần lãi thả nổi $R_{\text{flt}}$ để xác định chi phí lãi suất cố định hiệu dụng $R_{\text{eff, debt}}$, sau đó nhân với $NP$ nếu cần quy đổi ra số tiền lãi mỗi kỳ.

> [!exm] Dạng: Chuyển đổi Chi phí Nợ Thả nổi sang Cố định bằng Swap
> Hai năm trước, Microsoft vay $100$ triệu USD kỳ hạn $5$ năm (còn $3$ năm đến đáo hạn) với lãi suất thả nổi $\text{LIBOR} + 0{,}1\%$/năm. Dự báo $\text{LIBOR}$ sẽ tăng trong các năm tới, Microsoft ký hợp đồng hoán đổi kỳ hạn $3$ năm với gốc danh nghĩa $100$ triệu USD, trả cho dealer $5\%$/năm cố định và nhận $\text{LIBOR}$. Xác định chi phí lãi suất cố định hiệu dụng và chi phí lãi ròng hằng năm của Microsoft.
>
> Giải pháp:
>
> Tổng hợp các dòng lãi suất hằng năm trên vốn gốc $100$ triệu USD:
> - Trả lãi khoản vay gốc: $-(\text{LIBOR} + 0{,}1\%)$.
> - Nhận lãi thả nổi từ swap dealer: $+\text{LIBOR}$.
> - Trả lãi cố định cho swap dealer: $-5\%$.
>
> Cộng gộp các tỷ lệ lãi suất:
>
> $$
> -(\text{LIBOR} + 0{,}1\%) + \text{LIBOR} - 5\% = -5{,}1\%/\text{năm}.
> $$
>
> Thành phần $\text{LIBOR}$ bị triệt tiêu, giúp Microsoft cố định chi phí đi vay ở mức $5{,}1\%$/năm, tương ứng chi phí lãi ròng $100{,}000{,}000 \times 5{,}1\% = 5{,}1$ triệu USD/năm trong $3$ năm còn lại.

> [!obs] Dạng: Phân tích Lợi thế So sánh (Comparative Advantage) trong Swap
> Áp dụng **Lợi ích Chi phí từ Lợi thế So sánh (Quality Spread Differential - QSD)**:
> 1. Tính chênh lệch lãi suất giữa hai doanh nghiệp ở thị trường cố định ($\Delta_{\text{fix}}$) và thị trường thả nổi ($\Delta_{\text{flt}}$).
> 2. Tính tổng lợi ích chênh lệch $\text{QSD} = |\Delta_{\text{fix}} - \Delta_{\text{flt}}|$.
> 3. Phân công bên có lợi thế tương đối lớn hơn ở thị trường cố định vay cố định, bên kia vay thả nổi; trừ phần tiết kiệm được phân bổ khỏi chi phí tự vay trực tiếp để xác định chi phí đi vay thực tế của từng bên.

> [!exm] Dạng: Phân tích Lợi thế So sánh (Comparative Advantage) trong Swap
> Công ty AAA có thể vay cố định ở mức $4{,}0\%$ hoặc thả nổi ở mức $\text{LIBOR} + 0{,}0\%$. Công ty BBB có thể vay cố định ở mức $5{,}2\%$ hoặc thả nổi ở mức $\text{LIBOR} + 0{,}6\%$. Hai bên ký hợp đồng hoán đổi lãi suất và chia đều tổng lợi ích chi phí (không qua trung gian thu phí). Tính tổng lợi ích QSD và chi phí đi vay thực tế của mỗi công ty.
>
> Giải pháp:
>
> 1. Chênh lệch lãi suất giữa BBB và AAA:
>    - Thị trường cố định: $\Delta_{\text{fix}} = 5{,}2\% - 4{,}0\% = 1{,}2\%$.
>    - Thị trường thả nổi: $\Delta_{\text{flt}} = (\text{LIBOR} + 0{,}6\%) - (\text{LIBOR} + 0{,}0\%) = 0{,}6\%$.
>
> 2. Tổng lợi ích tiết kiệm chi phí của hoán đổi:
>
> $$
> \text{QSD} = 1{,}2\% - 0{,}6\% = 0{,}6\%.
> $$
>
> 3. Phân công vay và chia đều lợi ích ($0{,}3\%$ mỗi bên):
>    - AAA vay cố định $4{,}0\%$ rồi hoán đổi sang trả thả nổi, giảm được $0{,}3\%$ so với tự vay thả nổi: chi phí thực tế là $(\text{LIBOR} + 0{,}0\%) - 0{,}3\% = \text{LIBOR} - 0{,}3\%$.
>    - BBB vay thả nổi $\text{LIBOR} + 0{,}6\%$ rồi hoán đổi sang trả cố định, giảm được $0{,}3\%$ so với tự vay cố định: chi phí thực tế là $5{,}2\% - 0{,}3\% = 4{,}9\%$.

> [!obs] Dạng: Dòng tiền của Trần Lãi suất (Interest Rate Cap) và Sàn Lãi suất (Interest Rate Floor)
> Áp dụng **Trần Lãi suất (Interest Rate Cap), Sàn Lãi suất (Floor) và Khung Lãi suất (Collar)**:
> - Phí mua ban đầu trả tại $t = 0$ bằng tỷ lệ phí nhân với vốn gốc danh nghĩa $NP$.
> - **Với Cap ($R_{\text{cap}}$):** Ở mỗi kỳ có lãi suất thị trường $R_{\text{mkt}}$, bên mua nhận $CF_{\text{cap}} = NP \cdot \max(R_{\text{mkt}} - R_{\text{cap}}, 0)$ và bên bán chi trả $-CF_{\text{cap}}$ (chưa tính phí đã thu ban đầu).
> - **Với Floor ($R_{\text{floor}}$):** Ở mỗi kỳ có lãi suất thị trường $R_{\text{mkt}}$, bên mua nhận $CF_{\text{floor}} = NP \cdot \max(R_{\text{floor}} - R_{\text{mkt}}, 0)$ và bên bán chi trả $-CF_{\text{floor}}$ (chưa tính phí đã thu ban đầu).

> [!exm] Dạng: Dòng tiền của Trần Lãi suất (Interest Rate Cap) và Sàn Lãi suất (Floor)
> **Bài toán A (Interest Rate Cap):** Ngân hàng Northbrook mua một Cap kỳ hạn $4$ năm với phí bằng $3\%$ vốn gốc danh nghĩa $NP = 100$ triệu USD, lãi suất trần $R_{\text{cap}} = 9\%$, chỉ số tham chiếu là $\text{LIBOR}$. Dự báo $\text{LIBOR}$ cuối mỗi năm trong $4$ năm tới lần lượt là $8\%$, $10\%$, $12\%$ và $13\%$. Xác định phí ban đầu và dòng tiền thanh toán hằng năm của bên mua và bên bán Cap.
>
> **Bài toán B (Interest Rate Floor):** Ngân hàng Iowa City mua một Floor kỳ hạn $3$ năm với phí bằng $2\%$ vốn gốc danh nghĩa $NP = 80$ triệu USD, lãi suất sàn $R_{\text{floor}} = 6\%$, chỉ số tham chiếu là $\text{LIBOR}$. Dự báo $\text{LIBOR}$ cuối mỗi năm trong $3$ năm tới lần lượt là $6\%$, $5\%$ và $4\%$. Xác định phí ban đầu và dòng tiền thanh toán hằng năm của bên mua và bên bán Floor.
>
> Giải pháp:
>
> **Bài toán A (Cap):**
> - **Phí ban đầu (tại $t = 0$):** Northbrook trả $3\% \times 100{,}000{,}000 = 3{,}000{,}000$ USD (bên bán nhận $+3{,}000{,}000$ USD).
> - **Cuối năm 1 ($\text{LIBOR} = 8\% < 9\%$):** Northbrook nhận $0$ USD; bên bán chi $0$ USD.
> - **Cuối năm 2 ($\text{LIBOR} = 10\% > 9\%$):** Northbrook nhận $100{,}000{,}000 \times (10\% - 9\%) = 1{,}000{,}000$ USD; bên bán chi $-1{,}000{,}000$ USD.
> - **Cuối năm 3 ($\text{LIBOR} = 12\% > 9\%$):** Northbrook nhận $100{,}000{,}000 \times (12\% - 9\%) = 3{,}000{,}000$ USD; bên bán chi $-3{,}000{,}000$ USD.
> - **Cuối năm 4 ($\text{LIBOR} = 13\% > 9\%$):** Northbrook nhận $100{,}000{,}000 \times (13\% - 9\%) = 4{,}000{,}000$ USD; bên bán chi $-4{,}000{,}000$ USD.
>
> **Bài toán B (Floor):**
> - **Phí ban đầu (tại $t = 0$):** Iowa City trả $2\% \times 80{,}000{,}000 = 1{,}600{,}000$ USD (bên bán nhận $+1{,}600{,}000$ USD).
> - **Cuối năm 1 ($\text{LIBOR} = 6\% = 6\%$):** Iowa City nhận $0$ USD; bên bán chi $0$ USD.
> - **Cuối năm 2 ($\text{LIBOR} = 5\% < 6\%$):** Iowa City nhận $80{,}000{,}000 \times (6\% - 5\%) = 800{,}000$ USD; bên bán chi $-800{,}000$ USD.
> - **Cuối năm 3 ($\text{LIBOR} = 4\% < 6\%$):** Iowa City nhận $80{,}000{,}000 \times (6\% - 4\%) = 1{,}600{,}000$ USD; bên bán chi $-1{,}600{,}000$ USD.
```[cite: 4, 18, 24, 25, 26, 28, 30, 31, 32, 33, 34, 35, 37, 38, 39, 40, 42, 47, 48, 49, 50, 51]