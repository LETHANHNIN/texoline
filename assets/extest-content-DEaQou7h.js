const n=`%%@phan mc
\\begin{ex}%[12CN1N1-1]
Trong mạch điện xoay chiều ba pha đối xứng, ba sức điện động ở ba pha có cùng biên độ, cùng tần số và lệch pha nhau từng đôi một góc
\\choice
{$\\dfrac{\\pi}{2}$}
{\\True $\\dfrac{2\\pi}{3}$}
{$\\pi$}
{$\\dfrac{\\pi}{3}$}
\\loigiai{Nguồn xoay chiều ba pha đối xứng gồm ba sức điện động lệch pha nhau $120^\\circ$ ($\\dfrac{2\\pi}{3}\\text{ rad}$).}
\\end{ex}
\\begin{ex}%[12CN1H2-1]
Khi nối nguồn điện xoay chiều ba pha hình sao ($Y$) có dây trung tính, mối liên hệ giữa điện áp dây $U_d$ và điện áp pha $U_p$ là
\\choice
{$U_d = U_p$}
{\\True $U_d = \\sqrt{3}\\,U_p$}
{$U_d = 3U_p$}
{$U_d = \\dfrac{U_p}{\\sqrt{3}}$}
\\loigiai{Với cách nối hình sao, $I_d = I_p$ và $U_d = \\sqrt{3}\\,U_p$ (ví dụ lưới điện hạ áp $380/220\\text{ V}$).}
\\end{ex}
\\begin{ex}%[12CN1N3-1]
Thiết bị nào trong mạng điện hạ áp sinh hoạt có chức năng tự động ngắt mạch khi xảy ra sự cố quá tải hoặc ngắn mạch?
\\choice
{Công tơ điện}
{\\True Aptomat (CB)}
{Ổ cắm điện}
{Công tắc hai cực}
\\loigiai{Aptomat (Circuit Breaker) bảo vệ mạch điện và thiết bị bằng cách tự động ngắt nguồn khi quá tải hoặc ngắn mạch.}
\\end{ex}
\\begin{ex}%[12CN1N4-1]
Biện pháp an toàn điện nào sau đây giúp bảo vệ người sử dụng khỏi nguy cơ bị điện giật khi thiết bị điện vỏ kim loại bị rò điện?
\\choice
{\\True Nối đất bảo vệ cho vỏ kim loại và sử dụng aptomat chống dòng rò (RCBO)}
{Dùng dây dẫn tiết diện thật nhỏ để giảm chi phí}
{Tháo bỏ chân nối đất của phích cắm ba chấu}
{Chạm trực tiếp bằng tay trần để kiểm tra rò điện}
\\loigiai{Nối đất kết hợp thiết bị chống rò điện (RCD/RCBO) giúp dẫn dòng rò xuống đất và ngắt điện tức thời.}
\\end{ex}
\\begin{ex}%[12CN2N1-1]
Linh kiện điện tử thụ động nào có chức năng cản trở dòng điện và phân chia điện áp trong mạch?
\\choice
{\\True Điện trở ($R$)}
{Diode bán dẫn}
{Transistor lưỡng cực (BJT)}
{Vi điều khiển}
\\loigiai{Điện trở là linh kiện thụ động dùng để hạn chế dòng điện và phân áp trong mạch điện tử.}
\\end{ex}
\\begin{ex}%[12CN2N2-1]
Đặc tính cơ bản của diode chỉnh lưu bán dẫn trong mạch điện tử là
\\choice
{khuếch đại tín hiệu âm thanh với hệ số lớn}
{\\True chỉ cho dòng điện đi qua theo một chiều từ anode sang cathode khi phân cực thuận}
{tự phát ra năng lượng điện khi đặt trong bóng tối}
{lưu trữ chương trình điều khiển như bộ nhớ ROM}
\\loigiai{Diode tiếp giáp $p\\text{-}n$ dẫn điện một chiều khi phân cực thuận, được dùng phổ biến trong mạch chỉnh lưu.}
\\end{ex}
\\begin{ex}%[12CN2H3-1]
Một điện trở bốn vòng màu có thứ tự các vòng: Đỏ -- Tím -- Nâu -- Nhũ vàng. Giá trị điện trở danh định và sai số tương ứng là
\\choice
{$27\\,\\Omega \\pm 5\\%$}
{\\True $270\\,\\Omega \\pm 5\\%$}
{$2{,}7\\text{ k}\\Omega \\pm 5\\%$}
{$270\\,\\Omega \\pm 10\\%$}
\\loigiai{Đỏ $= 2$, Tím $= 7$, Nâu $= \\times 10^1$, Nhũ vàng $= \\pm 5\\%$. Vậy $R = 27 \\times 10 = 270\\,\\Omega \\pm 5\\%$.}
\\end{ex}
\\begin{ex}%[12CN2N4-1]
Trong mạch điện tử tương tự, linh kiện khuếch đại thuật toán (Op-Amp) thường được dùng để
\\choice
{\\True khuếch đại điện áp, cộng tín hiệu và so sánh điện áp}
{thay thế máy phát điện xoay chiều ba pha}
{đóng ngắt dòng điện hàng trăm ampe trong lưới cao áp}
{truyền dẫn sóng cơ học dưới nước}
\\loigiai{Op-Amp (như IC LM741, LM358) là linh kiện cốt lõi trong các mạch khuếch đại đảo, không đảo, mạch cộng và mạch so sánh.}
\\end{ex}
\\begin{ex}%[12CN3N1-1]
Trong kĩ thuật điện tử số, đầu ra $Y$ của cổng logic AND hai đầu vào $A, B$ nhận mức logic $1$ khi nào?
\\choice
{Chỉ cần một trong hai đầu vào bằng $1$}
{\\True Khi cả hai đầu vào $A$ và $B$ đều bằng $1$}
{Khi cả hai đầu vào $A$ và $B$ đều bằng $0$}
{Khi hai đầu vào có giá trị khác nhau}
\\loigiai{Hàm logic của cổng AND là $Y = A \\cdot B$, chỉ bằng $1$ khi $A = 1$ và $B = 1$.}
\\end{ex}
\\begin{ex}%[12CN3H2-1]
Đầu ra của cổng NAND hai đầu vào $A = 1$, $B = 1$ có giá trị logic là
\\choice
{\\True $0$}
{$1$}
{$2$}
{Không xác định}
\\loigiai{Cổng NAND là phủ định của AND: $Y = \\overline{A \\cdot B} = \\overline{1\\cdot 1} = 0$.}
\\end{ex}
\\begin{ex}%[12CN4N1-1]
Khối nào trong vi điều khiển đảm nhận nhiệm vụ thực hiện các phép toán số học, logic và điều phối hoạt động của toàn bộ chip?
\\choice
{\\True Khối xử lí trung tâm (CPU)}
{Chân cấp nguồn $V_{CC}$}
{Vỏ bảo vệ nhựa}
{Bộ nguồn pin ngoài}
\\loigiai{CPU bên trong vi điều khiển giải mã lệnh, thực hiện tính toán và điều khiển các khối bộ nhớ, cổng vào/ra.}
\\end{ex}
\\begin{ex}%[12CN4H2-1]
Trong một hệ thống chiếu sáng thông minh tự động bật đèn khi trời tối dùng vi điều khiển, linh kiện nào đóng vai trò cảm biến đầu vào?
\\choice
{Đèn LED chiếu sáng}
{Rơ-le đóng cắt tải}
{\\True Quang trở (LDR) hoặc cảm biến ánh sáng}
{Còi báo động}
\\loigiai{Quang trở (LDR) biến đổi cường độ ánh sáng môi trường thành tín hiệu điện đưa vào chân đầu vào của vi điều khiển.}
\\end{ex}
%%@phan tf
\\begin{ex}%[12CN1V1-1]
Một mạch điện xoay chiều ba pha đối xứng có điện áp dây $U_d = 380\\text{ V}$ cấp điện cho một tải ba pha đối xứng gồm ba điện trở thuần giống nhau $R = 44\\,\\Omega$ mắc hình sao ($Y$).
\\choiceTF[t]
{\\True Điện áp pha đặt lên mỗi điện trở của tải xấp xỉ bằng $220\\text{ V}$}
{\\True Cường độ dòng điện pha chạy qua mỗi điện trở bằng $5\\text{ A}$}
{Vì tải mắc hình sao nên cường độ dòng điện dây lớn gấp $\\sqrt{3}$ lần dòng điện pha}
{\\True Tổng công suất tiêu thụ của tải ba pha xấp xỉ bằng $3{,}3\\text{ kW}$}
\\loigiai{
\\begin{itemchoice}
\\itemch Tải mắc hình sao nên $U_p = \\dfrac{U_d}{\\sqrt{3}} = \\dfrac{380}{\\sqrt{3}} \\approx 220\\text{ V}$.
\\itemch $I_p = \\dfrac{U_p}{R} = \\dfrac{220}{44} = 5\\text{ A}$.
\\itemch Với mạch mắc hình sao, $I_d = I_p = 5\\text{ A}$.
\\itemch $P = 3 U_p I_p = 3 \\cdot 220 \\cdot 5 = 3300\\text{ W} = 3{,}3\\text{ kW}$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12CN1V2-1]
Một hộ gia đình sử dụng lưới điện sinh hoạt $220\\text{ V}$ với các thiết bị dùng đồng thời vào giờ cao điểm gồm: $1$ bếp từ công suất $2000\\text{ W}$, $1$ điều hoà công suất $1000\\text{ W}$ và hệ thống đèn, quạt tổng công suất $300\\text{ W}$ (coi hệ số công suất $\\cos\\varphi \\approx 1$).
\\choiceTF[t]
{\\True Tổng công suất tiêu thụ điện của gia đình vào giờ cao điểm là $3300\\text{ W}$}
{\\True Cường độ dòng điện tổng chạy qua dây dẫn chính xấp xỉ bằng $15\\text{ A}$}
{Nên chọn aptomat tổng có dòng điện định mức $10\\text{ A}$ để tiết kiệm chi phí lắp đặt}
{\\True Thiết bị công suất lớn như bếp từ và điều hoà nên bố trí nhánh riêng có aptomat bảo vệ độc lập}
\\loigiai{
\\begin{itemchoice}
\\itemch $P_{\\text{tổng}} = 2000 + 1000 + 300 = 3300\\text{ W}$.
\\itemch $I = \\dfrac{P}{U} = \\dfrac{3300}{220} = 15\\text{ A}$.
\\itemch Chọn aptomat $10\\text{ A} < 15\\text{ A}$ sẽ liên tục bị ngắt mạch; cần chọn định mức lớn hơn (ví dụ $20\\text{ A}$ hoặc $25\\text{ A}$).
\\itemch Tách nhánh riêng cho tải công suất lớn bảo đảm an toàn, dễ bảo trì và tránh quá tải cục bộ.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12CN3V1-1]
Cho mạch logic tổ hợp như hình dưới đây gồm một cổng AND hai đầu vào $A, B$ nối tiếp với một cổng NOT ở đầu ra $Y$.
\\begin{center}
\\begin{tikzpicture}[scale=0.85,>=stealth]
\\draw[thick] (0,0.8)--(0.8,0.8) node[pos=0,left]{$A$};
\\draw[thick] (0,0.2)--(0.8,0.2) node[pos=0,left]{$B$};
\\draw[thick,fill=sangnhat] (0.8,0)--(1.4,0) arc(-90:90:0.5) -- (0.8,1) -- cycle;
\\node at (1.28,0.5) {\\scriptsize AND};
\\draw[thick] (1.9,0.5)--(2.4,0.5);
\\draw[thick,fill=sangnhat] (2.4,0.15)--(3.05,0.5)--(2.4,0.85)--cycle;
\\draw[thick] (3.13,0.5) circle (0.08);
\\draw[thick] (3.21,0.5)--(3.8,0.5) node[right]{$Y$};
\\end{tikzpicture}
\\end{center}
\\choiceTF[t]
{\\True Biểu thức đại số logic của mạch trên là $Y = \\overline{A \\cdot B}$}
{\\True Mạch tổ hợp trên tương đương về mặt chức năng với một cổng NAND hai đầu vào}
{Khi $A = 0$ và $B = 1$ thì đầu ra $Y$ có giá trị logic bằng $0$}
{\\True Đầu ra $Y$ chỉ nhận giá trị $0$ trong trường hợp duy nhất $A = 1$ và $B = 1$}
\\loigiai{
\\begin{itemchoice}
\\itemch Đầu ra cổng AND là $A\\cdot B$, qua cổng NOT đảo thành $Y = \\overline{A\\cdot B}$.
\\itemch Cổng AND nối tiếp cổng NOT chính là cổng NAND.
\\itemch Khi $A=0, B=1 \\Rightarrow A\\cdot B = 0 \\Rightarrow Y = \\overline{0} = 1$.
\\itemch Chỉ khi $A = B = 1$ thì $A\\cdot B = 1 \\Rightarrow Y = 0$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12CN4V1-1]
Một nhóm học sinh thiết kế mô hình tưới cây tự động sử dụng bo mạch vi điều khiển (Arduino), cảm biến độ ẩm đất đọc qua chân tương tự \\texttt{A0} và máy bơm mini điều khiển qua mô-đun rơ-le ở chân số \\texttt{D7}.
\\choiceTF[t]
{\\True Bộ chuyển đổi ADC bên trong vi điều khiển giúp chuyển tín hiệu tương tự từ cảm biến độ ẩm thành giá trị số để xử lí}
{\\True Mô-đun rơ-le giúp cách li và đóng cắt dòng điện lớn hơn cho máy bơm vì chân vi điều khiển có dòng ra nhỏ}
{Có thể cấp nguồn trực tiếp cho động cơ máy bơm công suất lớn từ chân tín hiệu \\texttt{D7} mà không cần mạch công suất}
{\\True Có thể mở rộng mô hình bằng cách thêm màn hình LCD hiển thị độ ẩm đất theo thời gian thực}
\\loigiai{
\\begin{itemchoice}
\\itemch Chân tương tự \\texttt{A0} sử dụng bộ ADC $10$-bit chuyển điện áp thành số nguyên $0\\text{--}1023$.
\\itemch Rơ-le hoặc mạch transistor công suất bảo vệ vi điều khiển khi điều khiển tải có dòng lớn.
\\itemch Chân GPIO vi điều khiển chỉ chịu dòng vài chục mA, nối trực tiếp máy bơm sẽ làm hỏng vi điều khiển.
\\itemch Vi điều khiển có nhiều chân giao tiếp (như I2C) dễ dàng kết nối thêm màn hình hiển thị hoặc mô-đun Wi-Fi.
\\end{itemchoice}}
\\end{ex}
`,s=Object.freeze(Object.defineProperty({__proto__:null,default:n},Symbol.toStringTag,{value:"Module"})),t=`%%@phan mc
\\begin{ex}%[12CN5N1-1]
Theo mục đích sử dụng chủ yếu ở Việt Nam, rừng được phân chia thành ba loại cơ bản nào sau đây?
\\choice
{\\True Rừng đặc dụng, rừng phòng hộ và rừng sản xuất}
{Rừng tự nhiên, rừng trồng và rừng ven đô}
{Rừng lá rộng, rừng lá kim và rừng ngập mặn}
{Rừng gỗ lớn, rừng tre nứa và rừng cây ăn quả}
\\loigiai{Luật Lâm nghiệp phân loại rừng theo mục đích sử dụng thành 3 loại: rừng đặc dụng, rừng phòng hộ và rừng sản xuất.}
\\end{ex}
\\begin{ex}%[12CN5N2-1]
Loại rừng nào được xây dựng chủ yếu nhằm bảo vệ nguồn nước, chống xói mòn đất, chắn gió, chắn cát bay và hạn chế thiên tai?
\\choice
{Rừng sản xuất}
{\\True Rừng phòng hộ}
{Rừng đặc dụng}
{Rừng công viên}
\\loigiai{Rừng phòng hộ đầu nguồn và ven biển giữ vai trò điều tiết nước, chống sạt lở, chắn sóng và bảo vệ đê điều.}
\\end{ex}
\\begin{ex}%[12CN5H3-1]
Mục đích chính của biện pháp tỉa thưa trong chăm sóc rừng trồng kinh doanh gỗ lớn là
\\choice
{làm giảm tốc độ sinh trưởng của cây rừng}
{\\True tạo không gian dinh dưỡng và ánh sáng thuận lợi cho các cây gỗ tốt phát triển đường kính}
{loại bỏ hoàn toàn thảm thực vật dưới tán rừng}
{tăng mật độ cây rừng lên mức tối đa}
\\loigiai{Tỉa thưa loại bỏ cây sâu bệnh, cong queo để tập trung ánh sáng và dinh dưỡng cho cây mục đích đạt gỗ lớn chất lượng cao.}
\\end{ex}
\\begin{ex}%[12CN5N4-1]
Giải pháp nào sau đây góp phần quan trọng trong phòng cháy, chữa cháy rừng vào mùa khô?
\\choice
{Đốt thực bì bừa bãi khi gió lớn}
{\\True Xây dựng đường băng cản lửa, phát dọn thực bì đúng kĩ thuật và trực cảnh báo cháy rừng}
{Khai thác trắng toàn bộ diện tích rừng phòng hộ}
{Ngăn cấm mọi hoạt động tuần tra bảo vệ rừng}
\\loigiai{Đường băng cản lửa và giám sát cấp dự báo cháy rừng giúp ngăn chặn lửa lan rộng khi xảy ra sự cố.}
\\end{ex}
\\begin{ex}%[12CN6N1-1]
Phân loại theo nguồn gốc, nhóm thuỷ sản nào sau đây thuộc loài bản địa có giá trị xuất khẩu lớn của Việt Nam?
\\choice
{\\True Cá tra, tôm sú}
{Cá hồi vân}
{Tôm hùm đất châu Mỹ}
{Cá tầm Nga}
\\loigiai{Cá tra và tôm sú là các đối tượng thuỷ sản bản địa chủ lực, chiếm tỉ trọng lớn trong kim ngạch xuất khẩu thuỷ sản nước ta.}
\\end{ex}
\\begin{ex}%[12CN6N2-1]
Thông số môi trường nước nào sau đây biểu thị hàm lượng khí oxy hoà tan cần thiết cho hoạt động hô hấp của cá, tôm trong ao nuôi?
\\choice
{Độ mặn ($S$)}
{Độ kiềm}
{\\True Oxy hoà tan (DO)}
{Độ trong}
\\loigiai{DO (Dissolved Oxygen, đơn vị $\\mathrm{mg/L}$) là chỉ tiêu sống còn đối với động vật thuỷ sản nuôi thâm canh.}
\\end{ex}
\\begin{ex}%[12CN6H3-1]
Khoảng giá trị pH của nước ao nuôi thích hợp nhất đối với đa số các loài cá nước ngọt và tôm nuôi phổ biến ở Việt Nam là
\\choice
{$3{,}5 \\text{ -- } 5{,}0$}
{\\True $6{,}5 \\text{ -- } 8{,}5$}
{$9{,}5 \\text{ -- } 11{,}0$}
{$1{,}0 \\text{ -- } 3{,}0$}
\\loigiai{Khoảng $\\mathrm{pH}$ từ $6{,}5$ đến $8{,}5$ giúp thuỷ sản sinh trưởng ổn định và hạn chế độc tính của $\\mathrm{NH_3}$, $\\mathrm{H_2S}$.}
\\end{ex}
\\begin{ex}%[12CN6N4-1]
Việc sử dụng chế phẩm sinh học (vi sinh vật có lợi) trong quản lí môi trường ao nuôi thuỷ sản mang lại tác dụng chủ yếu nào?
\\choice
{\\True Phân huỷ chất hữu cơ dư thừa, giảm khí độc $\\mathrm{NH_3}$, $\\mathrm{NO_2^-}$ và ổn định hệ sinh thái ao}
{Tiêu diệt toàn bộ sinh vật sống trong ao nuôi kể cả tôm cá}
{Thay thế hoàn toàn nhu cầu cung cấp oxy cho ao nuôi}
{Làm tăng nhanh nồng độ kim loại nặng trong nước}
\\loigiai{Chế phẩm vi sinh phân giải mùn bã hữu cơ, ức chế vi khuẩn gây bệnh và cải thiện chất lượng nước thân thiện môi trường.}
\\end{ex}
\\begin{ex}%[12CN6H5-1]
Ưu điểm nổi bật của hệ thống nuôi thuỷ sản tuần hoàn (RAS -- Recirculating Aquaculture System) là
\\choice
{tiêu tốn rất nhiều nước sạch và xả thải trực tiếp ra sông}
{\\True tái sử dụng phần lớn lượng nước qua hệ thống lọc cơ học -- sinh học và kiểm soát chặt môi trường nuôi}
{chỉ nuôi được với mật độ rất thưa}
{phụ thuộc hoàn toàn vào thời tiết tự nhiên ngoài trời}
\\loigiai{Công nghệ RAS lọc và tuần hoàn lại nước, tiết kiệm nước, giảm ô nhiễm và cho phép nuôi mật độ cao an toàn sinh học.}
\\end{ex}
\\begin{ex}%[12CN6N6-1]
Trong công nghệ Biofloc nuôi tôm thâm canh, vai trò chính của các hạt bông sinh học (biofloc) là
\\choice
{làm tăng độ đục để che giấu tôm khỏi ánh sáng}
{\\True chuyển hoá chất thải chứa đạm thành sinh khối vi sinh vật làm nguồn thức ăn bổ sung cho tôm}
{tăng hàm lượng khí độc trong đáy ao}
{ngăn cản quá trình sục khí trong nước}
\\loigiai{Biofloc chuyển hoá $\\mathrm{NH_3}$ độc hại thành protein vi sinh vật, vừa làm sạch nước vừa giảm hệ số tiêu tốn thức ăn (FCR).}
\\end{ex}
\\begin{ex}%[12CN6N7-1]
Nguyên tắc quan trọng hàng đầu trong phòng, trị bệnh thuỷ sản bền vững là
\\choice
{lạm dụng kháng sinh trộn vào thức ăn hằng ngày ngay cả khi vật nuôi khoẻ}
{\\True phòng bệnh là chính, chọn giống sạch bệnh, quản lí tốt môi trường và dùng thuốc đúng quy định}
{xả bỏ nước ao đang có dịch bệnh thẳng ra kênh rạch chung}
{tăng gấp đôi lượng thức ăn khi cá, tôm có dấu hiệu bỏ ăn}
\\loigiai{Phòng bệnh tổng hợp (con giống khoẻ, an toàn sinh học, quản lí nước) giảm chi phí và tránh tồn dư kháng sinh trong sản phẩm.}
\\end{ex}
\\begin{ex}%[12CN6H8-1]
Hành vi nào sau đây góp phần bảo vệ và tái tạo nguồn lợi thuỷ sản tự nhiên?
\\choice
{Sử dụng xung điện và lưới mắt nhỏ đánh bắt cá con}
{Khai thác tận diệt vào mùa sinh sản của thuỷ sản}
{\\True Thả bổ sung giống thuỷ sản bản địa và tuân thủ kích cỡ mắt lưới, mùa vụ cấm khai thác}
{Phá huỷ rạn san hô và thảm cỏ biển ven bờ}
\\loigiai{Tuân thủ quy định khai thác hợp lí, bảo vệ bãi đẻ và thả giống tái tạo giúp duy trì nguồn lợi thuỷ sản lâu dài.}
\\end{ex}
%%@phan tf
\\begin{ex}%[12CN5V1-1]
Một hợp tác xã lâm nghiệp triển khai mô hình trồng rừng gỗ lớn (keo lai kết hợp cây bản địa) theo tiêu chuẩn quản lí rừng bền vững (FSC) với chu kì $10\\text{--}12$ năm thay vì khai thác gỗ nhỏ (dăm gỗ) ở chu kì $4\\text{--}5$ năm.
\\choiceTF[t]
{\\True Kéo dài chu kì kinh doanh gỗ lớn giúp tăng giá trị kinh tế trên một đơn vị diện tích rừng so với bán gỗ dăm}
{\\True Chứng chỉ quản lí rừng bền vững (FSC) tạo lợi thế lớn cho sản phẩm gỗ Việt Nam xuất khẩu sang thị trường quốc tế}
{Chuyển sang trồng rừng gỗ lớn làm giảm khả năng giữ đất và hấp thụ khí $\\mathrm{CO_2}$ của rừng}
{\\True Trong quá trình nuôi dưỡng rừng gỗ lớn cần thực hiện các đợt tỉa thưa và phòng trừ sâu bệnh hợp lí}
\\loigiai{
\\begin{itemchoice}
\\itemch Gỗ lớn phục vụ chế biến đồ mộc xuất khẩu có giá bán cao gấp nhiều lần gỗ nguyên liệu giấy.
\\itemch Chứng chỉ FSC xác nhận nguồn gốc gỗ hợp pháp, đáp ứng yêu cầu nghiêm ngặt của EU, Mỹ, Nhật Bản.
\\itemch Rừng gỗ lớn chu kì dài tăng sinh khối, tăng trữ lượng carbon hấp thụ và bảo vệ đất tốt hơn.
\\itemch Tỉa thưa và quản lí dịch hại là biện pháp kĩ thuật cốt lõi của kinh doanh rừng gỗ lớn.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12CN6V1-1]
Một trang trại nuôi tôm thẻ chân trắng thâm canh đo các thông số môi trường nước ao lúc 5 giờ sáng thu được kết quả: nhiệt độ $28^\\circ\\text{C}$, $\\mathrm{pH} = 7{,}8$, oxy hoà tan $\\mathrm{DO} = 2{,}4\\text{ mg/L}$, nồng độ $\\mathrm{NH_3}$ cao hơn ngưỡng cho phép và tôm có biểu hiện nổi đầu.
\\choiceTF[t]
{\\True Giá trị nhiệt độ $28^\\circ\\text{C}$ và $\\mathrm{pH} = 7{,}8$ nằm trong khoảng thích hợp cho tôm thẻ chân trắng sinh trưởng}
{\\True Hàm lượng oxy hoà tan $\\mathrm{DO} = 2{,}4\\text{ mg/L}$ đang ở mức thấp, là nguyên nhân trực tiếp làm tôm nổi đầu}
{Khi tôm nổi đầu do thiếu oxy, cần lập tức tăng gấp đôi khẩu phần thức ăn để tôm có thêm sức}
{\\True Trang trại cần tăng cường chạy quạt nước, sục khí đáy, giảm lượng thức ăn và bổ sung chế phẩm vi sinh xử lí khí độc}
\\loigiai{
\\begin{itemchoice}
\\itemch Nhiệt độ tối ưu của tôm thẻ khoảng $26\\text{--}30^\\circ\\text{C}$ và $\\mathrm{pH}$ thích hợp $7{,}5\\text{--}8{,}5$.
\\itemch Tôm nuôi thâm canh cần $\\mathrm{DO} \\ge 4\\text{ mg/L}$; mức $2{,}4\\text{ mg/L}$ gây thiếu oxy nghiêm trọng.
\\itemch Cho ăn thêm làm dư thừa thức ăn, tăng phân huỷ yếm khí, tiêu hao oxy nhiều hơn và tăng khí độc $\\mathrm{NH_3}$.
\\itemch Chạy quạt nước cung cấp oxy khẩn cấp, kết hợp giảm ăn và dùng vi sinh xử lí đáy ao.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12CN6V2-1]
Xét ứng dụng công nghệ cao trong nuôi trồng thuỷ sản theo mô hình ao nổi lót bạt tròn áp dụng công nghệ Biofloc kết hợp hệ thống cho ăn tự động và cảm biến giám sát môi trường qua điện thoại.
\\choiceTF[t]
{\\True Hệ thống cảm biến giúp người nuôi theo dõi liên tục nhiệt độ, $\\mathrm{pH}$ và $\\mathrm{DO}$ để cảnh báo kịp thời}
{\\True Ao lót bạt có hố xi-phông giữa đáy giúp thu gom chất thải hiệu quả, giảm ô nhiễm đáy ao}
{Công nghệ Biofloc đòi hỏi phải tắt toàn bộ hệ thống sục khí để các hạt bông lắng xuống đáy}
{\\True Cho ăn tự động theo nhịp sinh học giúp giảm thức ăn dư thừa và hạ hệ số tiêu tốn thức ăn (FCR)}
\\loigiai{
\\begin{itemchoice}
\\itemch Cảm biến IoT cập nhật thông số $24/7$, giảm rủi ro sốc môi trường.
\\itemch Thiết kế đáy tròn lót bạt gom phân và vỏ tôm vào hố xi-phông dễ loại bỏ hằng ngày.
\\itemch Biofloc bắt buộc phải sục khí liên tục để giữ hạt bông lơ lửng và cung cấp oxy cho cả tôm lẫn vi sinh vật hiếu khí.
\\itemch Cho ăn đúng lượng, nhiều bữa nhỏ giúp tôm tiêu hoá tốt hơn và giảm FCR.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12CN6V3-1]
Để phòng bệnh tổng hợp cho ao nuôi cá tra xuất khẩu, hộ nuôi tiến hành cải tạo ao kĩ trước khi thả giống, chọn cá giống khoẻ mạnh đã qua kiểm dịch, định kì bổ sung vitamin C trộn thức ăn và ghi chép nhật kí sử dụng thuốc, hoá chất đầy đủ.
\\choiceTF[t]
{\\True Cải tạo ao (phơi đáy, bón vôi) giúp tiêu diệt mầm bệnh tồn lưu từ vụ nuôi trước}
{\\True Bổ sung vitamin C vào khẩu phần giúp tăng sức đề kháng tự nhiên cho cá khi thời tiết giao mùa}
{Sử dụng kháng sinh bị cấm để trị bệnh sẽ không ảnh hưởng đến việc xuất khẩu sản phẩm cá tra}
{\\True Ghi chép nhật kí nuôi giúp bảo đảm truy xuất nguồn gốc và tuân thủ thời gian ngừng thuốc trước khi thu hoạch}
\\loigiai{
\\begin{itemchoice}
\\itemch Sên vét bùn, bón vôi và phơi đáy cắt đứt chu kì phát triển của vi khuẩn, kí sinh trùng.
\\itemch Vitamin C hỗ trợ hệ miễn dịch và giảm stress cho cá khi môi trường biến động.
\\itemch Dư lượng kháng sinh cấm khiến lô hàng bị trả về và gây ảnh hưởng nghiêm trọng uy tín ngành thuỷ sản.
\\itemch Nhật kí nuôi là tiêu chuẩn bắt buộc của VietGAP, GlobalGAP và truy xuất nguồn gốc.
\\end{itemchoice}}
\\end{ex}
`,v=Object.freeze(Object.defineProperty({__proto__:null,default:t},Symbol.toStringTag,{value:"Module"})),h=`%%@phan mc
\\begin{ex}%[0D1N1-1]
Trong các câu sau, câu nào là một mệnh đề?
\\choice{Trời đẹp quá!}{\\True $2$ là số nguyên tố.}{Bạn học bài chưa?}{$x+1>0$.}
\\loigiai{Mệnh đề là câu khẳng định có tính đúng hoặc sai.}
\\end{ex}
\\begin{ex}%[0D1H1-3]
Phủ định của mệnh đề \`\`$\\forall x\\in\\mathbb{R},\\ x^2\\ge0$'' là
\\choice{$\\forall x\\in\\mathbb{R},\\ x^2<0$}{\\True $\\exists x\\in\\mathbb{R},\\ x^2<0$}{$\\exists x\\in\\mathbb{R},\\ x^2\\ge0$}{$\\forall x\\in\\mathbb{R},\\ x^2\\le0$}
\\loigiai{Đổi $\\forall$ thành $\\exists$ và phủ định tính chất.}
\\end{ex}
\\begin{ex}%[0D1N3-1]
Cho $A=\\{1;2;3\\}$ và $B=\\{2;3;4\\}$. Tập hợp $A\\cap B$ là
\\choice{$\\{1\\}$}{$\\{1;2;3;4\\}$}{\\True $\\{2;3\\}$}{$\\{4\\}$}
\\loigiai{Giao gồm các phần tử chung.}
\\end{ex}
\\begin{ex}%[0D1N2-2]
Tập hợp $\\{a;b\\}$ có bao nhiêu tập hợp con?
\\choice{$2$}{$3$}{$1$}{\\True $4$}
\\loigiai{Số tập con là $2^2=4$.}
\\end{ex}
\\begin{ex}%[0D2N1-1]
Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?
\\choice{$x^2+y<1$}{$xy>2$}{\\True $2x-y<3$}{$x+y^2\\ge0$}
\\loigiai{Dạng $ax+by<c$ với $a,b$ không đồng thời bằng $0$.}
\\end{ex}
\\begin{ex}%[0D2N1-2]
Điểm nào sau đây thuộc miền nghiệm của bất phương trình $x+y<2$?
\\choice{\\True $(0;0)$}{$(2;1)$}{$(1;2)$}{$(3;0)$}
\\loigiai{$0+0<2$ đúng.}
\\end{ex}
\\begin{ex}%[0H4N1-1]
Giá trị của $\\sin150^\\circ$ bằng
\\choice{$-\\dfrac12$}{$\\dfrac{\\sqrt3}{2}$}{$-\\dfrac{\\sqrt3}{2}$}{\\True $\\dfrac12$}
\\loigiai{$\\sin150^\\circ=\\sin30^\\circ$.}
\\end{ex}
\\begin{ex}%[0H4N2-1]
Trong tam giác $ABC$ với $BC=a$, $CA=b$, $AB=c$, khẳng định nào đúng?
\\choice{$a^2=b^2+c^2+2bc\\cos A$}{\\True $a^2=b^2+c^2-2bc\\cos A$}{$a^2=b^2+c^2-bc\\cos A$}{$a^2=b^2-c^2-2bc\\cos A$}
\\loigiai{Định lí côsin.}
\\end{ex}
\\begin{ex}%[0H4H2-1]
Tam giác $ABC$ có $b=3$, $c=4$, $\\widehat{A}=60^\\circ$. Độ dài cạnh $a$ bằng
\\choice{$5$}{$\\sqrt{37}$}{\\True $\\sqrt{13}$}{$7$}
\\loigiai{$a^2=9+16-2\\cdot3\\cdot4\\cdot\\dfrac12=13$.}
\\end{ex}
\\begin{ex}%[0H5N2-1]
Cho hình bình hành $ABCD$. Vectơ $\\overrightarrow{AB}+\\overrightarrow{AD}$ bằng
\\choice{\\True $\\overrightarrow{AC}$}{$\\overrightarrow{BD}$}{$\\overrightarrow{CA}$}{$\\overrightarrow{DB}$}
\\loigiai{Quy tắc hình bình hành.}
\\end{ex}
\\begin{ex}%[0H5H2-2]
Cho hình vuông $ABCD$ cạnh $a$. Độ dài của $\\overrightarrow{AB}+\\overrightarrow{AD}$ bằng
\\choice{$2a$}{$a$}{\\True $a\\sqrt2$}{$\\dfrac{a\\sqrt2}{2}$}
\\loigiai{Bằng độ dài đường chéo $AC$.}
\\end{ex}
\\begin{ex}%[0D3N2-1]
Toạ độ đỉnh của parabol $y=x^2-4x+3$ là
\\choice{$(-2;15)$}{$(2;1)$}{$(4;3)$}{\\True $(2;-1)$}
\\loigiai{$x_I=2$, $y_I=-1$.}
\\end{ex}
%%@phan tf
\\begin{ex}%[0D1H3-2]
Cho hai tập hợp $A=[-1;3)$ và $B=(0;5)$.
\\choiceTF[t]
{\\True $A\\cap B=(0;3)$}
{\\True $A\\cup B=[-1;5)$}
{Số $-1$ thuộc tập hợp $B$}
{\\True $A\\setminus B=[-1;0]$}
\\loigiai{
\\begin{itemchoice}
\\itemch Phần chung của hai khoảng.
\\itemch Hợp của hai khoảng.
\\itemch $-1\\notin(0;5)$.
\\itemch Thuộc $A$ và không thuộc $B$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[0D3H2-2]
Cho hàm số $y=-x^2+2x+3$.
\\choiceTF[t]
{\\True Đồ thị có đỉnh $I(1;4)$}
{\\True Hàm số đồng biến trên khoảng $(-\\infty;1)$}
{Giá trị lớn nhất của hàm số bằng $3$}
{\\True Đồ thị cắt trục hoành tại hai điểm có hoành độ $-1$ và $3$}
\\loigiai{
\\begin{itemchoice}
\\itemch $x_I=1$, $y_I=4$.
\\itemch Do $a<0$.
\\itemch Giá trị lớn nhất bằng $4$.
\\itemch $-x^2+2x+3=0\\Leftrightarrow x=-1$ hoặc $x=3$.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[0D1V3-3]
Một lớp có $40$ học sinh, trong đó $25$ em thích Toán, $20$ em thích Văn và $10$ em thích cả hai môn. Có bao nhiêu em không thích môn nào trong hai môn đó?
\\shortans[oly]{5}
\\loigiai{$40-(25+20-10)=5$.}
\\end{ex}
\\begin{ex}%[0H4V3-1]
Tính diện tích tam giác có ba cạnh $7$, $8$, $9$ (làm tròn đến hàng phần mười).
\\shortans[oly]{26,8}
\\loigiai{$p=12$, $S=\\sqrt{12\\cdot5\\cdot4\\cdot3}=\\sqrt{720}\\approx26{,}8$.}
\\end{ex}
\\begin{ex}%[0D2V2-3]
Tìm giá trị lớn nhất của $F=3x+2y$ với $x,y\\ge0$, $x+y\\le4$ và $x\\le2$.
\\shortans[oly]{10}
\\loigiai{Tính $F$ tại các đỉnh $(0;0)$, $(2;0)$, $(2;2)$, $(0;4)$.}
\\end{ex}
\\begin{ex}%[0D3V1-2]
Parabol $y=ax^2+bx+c$ đi qua ba điểm $(0;1)$, $(1;0)$, $(2;1)$. Tính $a-b+c$.
\\shortans[oly]{4}
\\loigiai{$y=(x-1)^2$ nên $a=1$, $b=-2$, $c=1$.}
\\end{ex}
%%@phan tl
\\begin{bt}%[0D3H2-3]
(1,5 điểm) Lập bảng biến thiên và vẽ đồ thị hàm số $y=x^2-2x-3$.
\\loigiai{Đỉnh $I(1;-4)$, đồ thị cắt trục hoành tại $x=-1$ và $x=3$, cắt trục tung tại $y=-3$.}
\\end{bt}
\\begin{bt}%[0H5V3-1]
(1,5 điểm) Cho tam giác $ABC$ có trọng tâm $G$ và $M$ là trung điểm của $BC$. Chứng minh $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec{0}$.
\\loigiai{$\\overrightarrow{GB}+\\overrightarrow{GC}=2\\overrightarrow{GM}=-\\overrightarrow{GA}$.}
\\end{bt}
`,y=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),i=`%%@phan mc
\\begin{ex}%[1D1N1-1]
Góc có số đo $150^\\circ$ đổi sang radian là
\\choice{$\\dfrac{2\\pi}{3}$}{\\True $\\dfrac{5\\pi}{6}$}{$\\dfrac{3\\pi}{4}$}{$\\dfrac{7\\pi}{6}$}
\\loigiai{$150\\cdot\\dfrac{\\pi}{180}=\\dfrac{5\\pi}{6}$.}
\\end{ex}
\\begin{ex}%[1D1N5-1]
Nghiệm của phương trình $\\cos x=1$ là
\\choice{$x=\\pi+k2\\pi$}{$x=\\dfrac{\\pi}{2}+k\\pi$}{\\True $x=k2\\pi$}{$x=k\\pi$}
\\loigiai{$\\cos x=1\\Leftrightarrow x=k2\\pi$, $k\\in\\mathbb{Z}$.}
\\end{ex}
\\begin{ex}%[1D1N4-1]
Tập xác định của hàm số $y=\\tan x$ là
\\choice{$\\mathbb{R}$}{$\\mathbb{R}\\setminus\\{k\\pi\\}$}{$\\mathbb{R}\\setminus\\{k2\\pi\\}$}{\\True $\\mathbb{R}\\setminus\\left\\{\\dfrac{\\pi}{2}+k\\pi\\right\\}$}
\\loigiai{Điều kiện $\\cos x\\ne0$.}
\\end{ex}
\\begin{ex}%[1D2N2-1]
Cấp số cộng $(u_n)$ có $u_1=2$ và công sai $d=3$. Số hạng $u_{10}$ bằng
\\choice{\\True $29$}{$32$}{$26$}{$30$}
\\loigiai{$u_{10}=u_1+9d=29$.}
\\end{ex}
\\begin{ex}%[1D2N3-1]
Cấp số nhân $(u_n)$ có $u_1=2$ và công bội $q=3$. Số hạng $u_3$ bằng
\\choice{$8$}{\\True $18$}{$12$}{$54$}
\\loigiai{$u_3=u_1q^2=18$.}
\\end{ex}
\\begin{ex}%[1D3N1-1]
Giá trị của $\\lim\\dfrac{2n+1}{n-3}$ bằng
\\choice{$-\\dfrac13$}{$1$}{\\True $2$}{$+\\infty$}
\\loigiai{Chia cả tử và mẫu cho $n$.}
\\end{ex}
\\begin{ex}%[1D3H2-1]
Giá trị của $\\lim\\limits_{x\\to1}\\dfrac{x^2-1}{x-1}$ bằng
\\choice{$0$}{$1$}{$+\\infty$}{\\True $2$}
\\loigiai{$\\dfrac{x^2-1}{x-1}=x+1\\to2$.}
\\end{ex}
\\begin{ex}%[1D5N1-1]
Trong mẫu số liệu ghép nhóm, giá trị đại diện của nhóm $[20;30)$ là
\\choice{$20$}{\\True $25$}{$30$}{$10$}
\\loigiai{$\\dfrac{20+30}{2}=25$.}
\\end{ex}
\\begin{ex}%[1H4H1-1]
Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ là đường thẳng đi qua $S$ và song song với
\\choice{$AC$}{$AB$}{\\True $AD$}{$BD$}
\\loigiai{Hai mặt phẳng chứa hai đường song song $AD\\parallel BC$.}
\\end{ex}
\\begin{ex}%[1H4N3-1]
Cho hình hộp $ABCD.A'B'C'D'$. Đường thẳng $AB$ song song với mặt phẳng nào dưới đây?
\\choice{$(ABCD)$}{$(ABB'A')$}{$(ADD'A')$}{\\True $(A'B'C'D')$}
\\loigiai{$AB\\parallel A'B'$ và $AB\\not\\subset(A'B'C'D')$.}
\\end{ex}
\\begin{ex}%[1D1H2-1]
Cho $\\sin\\alpha=\\dfrac35$ với $\\dfrac{\\pi}{2}<\\alpha<\\pi$. Giá trị của $\\cos\\alpha$ bằng
\\choice{$\\dfrac45$}{\\True $-\\dfrac45$}{$\\dfrac25$}{$-\\dfrac25$}
\\loigiai{$\\cos\\alpha<0$ và $\\cos^2\\alpha=1-\\dfrac{9}{25}$.}
\\end{ex}
\\begin{ex}%[1D1N4-2]
Chu kì tuần hoàn của hàm số $y=\\sin x$ là
\\choice{$\\pi$}{$\\dfrac{\\pi}{2}$}{\\True $2\\pi$}{$4\\pi$}
\\loigiai{$\\sin(x+2\\pi)=\\sin x$.}
\\end{ex}
%%@phan tf
\\begin{ex}%[1D2H2-2]
Cho dãy số $(u_n)$ với $u_n=3n-1$.
\\choiceTF[t]
{\\True Số hạng đầu của dãy là $u_1=2$}
{\\True Dãy số là cấp số cộng có công sai $d=3$}
{\\True $29$ là số hạng thứ $10$ của dãy}
{Tổng $10$ số hạng đầu bằng $160$}
\\loigiai{
\\begin{itemchoice}
\\itemch $u_1=3-1=2$.
\\itemch $u_{n+1}-u_n=3$.
\\itemch $3n-1=29\\Leftrightarrow n=10$.
\\itemch $S_{10}=\\dfrac{10(2+29)}{2}=155$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[1D1H5-2]
Cho phương trình $2\\sin x-1=0$ trên đoạn $[0;2\\pi]$.
\\choiceTF[t]
{\\True Phương trình tương đương với $\\sin x=\\dfrac12$}
{\\True $x=\\dfrac{\\pi}{6}$ là một nghiệm}
{Phương trình có ba nghiệm trên đoạn đã cho}
{\\True Tổng các nghiệm bằng $\\pi$}
\\loigiai{
\\begin{itemchoice}
\\itemch Chuyển vế rồi chia cho $2$.
\\itemch $\\sin\\dfrac{\\pi}{6}=\\dfrac12$.
\\itemch Chỉ có hai nghiệm $\\dfrac{\\pi}{6}$ và $\\dfrac{5\\pi}{6}$.
\\itemch $\\dfrac{\\pi}{6}+\\dfrac{5\\pi}{6}=\\pi$.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[1D2V2-3]
Một rạp hát có $20$ hàng ghế, hàng đầu có $15$ ghế, mỗi hàng sau nhiều hơn hàng liền trước $2$ ghế. Rạp có tất cả bao nhiêu ghế?
\\shortans[oly]{680}
\\loigiai{$S_{20}=\\dfrac{20(2\\cdot15+19\\cdot2)}{2}=680$.}
\\end{ex}
\\begin{ex}%[1D3V2-3]
Tính $\\lim\\limits_{x\\to1}\\dfrac{\\sqrt{x+3}-2}{x-1}$.
\\shortans[oly]{0,25}
\\loigiai{Nhân liên hợp được $\\dfrac{1}{\\sqrt{x+3}+2}\\to\\dfrac14$.}
\\end{ex}
\\begin{ex}%[1D1V4-3]
Mực nước tại một cảng được cho bởi $h(t)=12+3\\cos\\dfrac{\\pi t}{6}$ (mét), $t$ tính bằng giờ. Mực nước cao nhất bằng bao nhiêu mét?
\\shortans[oly]{15}
\\loigiai{Giá trị lớn nhất đạt khi $\\cos\\dfrac{\\pi t}{6}=1$.}
\\end{ex}
\\begin{ex}%[1D2H3-2]
Cấp số nhân có $u_1=1$, $q=2$. Tính tổng $10$ số hạng đầu tiên.
\\shortans[oly]{1023}
\\loigiai{$S_{10}=\\dfrac{2^{10}-1}{2-1}=1023$.}
\\end{ex}
%%@phan tl
\\begin{bt}%[1D1H5-1]
(1,5 điểm) Giải phương trình $2\\cos x-\\sqrt3=0$.
\\loigiai{$\\cos x=\\dfrac{\\sqrt3}{2}\\Leftrightarrow x=\\pm\\dfrac{\\pi}{6}+k2\\pi$, $k\\in\\mathbb{Z}$.}
\\end{bt}
\\begin{bt}%[1H4H3-2]
(1,5 điểm) Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. Gọi $M$ là trung điểm của $SC$. Chứng minh $OM\\parallel(SAB)$.
\\loigiai{$OM$ là đường trung bình của tam giác $SAC$ nên $OM\\parallel SA$. Mà $SA\\subset(SAB)$ và $OM\\not\\subset(SAB)$ nên $OM\\parallel(SAB)$.}
\\end{bt}
`,T=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`%%@phan mc
\\begin{ex}%[2D4N1-1]
Họ nguyên hàm của hàm số $f(x)=2x+\\cos x$ là
\\choice
{$x^2-\\sin x+C$}
{\\True $x^2+\\sin x+C$}
{$2-\\sin x+C$}
{$2x^2+\\sin x+C$}
\\loigiai{$\\displaystyle\\int(2x+\\cos x)\\,\\mathrm{d}x=x^2+\\sin x+C$.}
\\end{ex}
\\begin{ex}%[2D1N1-2]
Cho hàm số $y=f(x)$ có bảng biến thiên như sau.
\\begin{center}
\\begin{tikzpicture}
\\tkzTabInit[lgt=1.2,espcl=2.4]{$x$/0.7,$f'(x)$/0.7,$f(x)$/1.8}{$-\\infty$,$-1$,$1$,$+\\infty$}
\\tkzTabLine{,+,z,-,z,+,}
\\tkzTabVar{-/$-\\infty$,+/$4$,-/$0$,+/$+\\infty$}
\\end{tikzpicture}
\\end{center}
Giá trị cực đại của hàm số đã cho bằng
\\choice
{$-1$}
{$1$}
{\\True $4$}
{$0$}
\\loigiai{Hàm số đạt cực đại tại $x=-1$ và $f(-1)=4$.}
\\end{ex}
\\begin{ex}%[2D1N4-1]
Đường tiệm cận ngang của đồ thị hàm số $y=\\dfrac{2x-1}{x+1}$ có phương trình là
\\choice
{$x=-1$}
{$y=-1$}
{$x=2$}
{\\True $y=2$}
\\loigiai{$\\lim\\limits_{x\\to\\pm\\infty}y=2$ nên tiệm cận ngang là $y=2$.}
\\end{ex}
\\begin{ex}%[2H2N2-1]
Trong không gian $Oxyz$, cho $\\vec{u}=2\\vec{i}-\\vec{j}+3\\vec{k}$. Toạ độ của vectơ $\\vec{u}$ là
\\choice
{\\True $(2;-1;3)$}
{$(2;1;3)$}
{$(-1;2;3)$}
{$(3;-1;2)$}
\\loigiai{Toạ độ của $\\vec u$ là các hệ số của $\\vec i,\\vec j,\\vec k$.}
\\end{ex}
\\begin{ex}%[2H5N3-1]
Trong không gian $Oxyz$, mặt cầu $(x-1)^2+(y+2)^2+z^2=9$ có tâm $I$ và bán kính $R$ là
\\choice
{$I(-1;2;0)$, $R=3$}
{\\True $I(1;-2;0)$, $R=3$}
{$I(1;-2;0)$, $R=9$}
{$I(-1;2;0)$, $R=9$}
\\loigiai{Tâm $I(1;-2;0)$, bán kính $R=\\sqrt9=3$.}
\\end{ex}
\\begin{ex}%[2D1N3-1]
Nghiệm của phương trình $2^{x-1}=8$ là
\\choice
{$x=3$}
{$x=5$}
{\\True $x=4$}
{$x=2$}
\\loigiai{$2^{x-1}=2^3\\Leftrightarrow x=4$.}
\\end{ex}
\\begin{ex}%[2D4N2-1]
Giá trị của $\\displaystyle\\int_0^2 3x^2\\,\\mathrm{d}x$ bằng
\\choice
{$12$}
{\\True $8$}
{$4$}
{$6$}
\\loigiai{$\\displaystyle\\int_0^2 3x^2\\,\\mathrm{d}x=x^3\\Big|_0^2=8$.}
\\end{ex}
\\begin{ex}%[2H5N1-1]
Trong không gian $Oxyz$, mặt phẳng $(P)\\colon 2x-y+z-3=0$ có một vectơ pháp tuyến là
\\choice
{$(2;1;1)$}
{$(2;-1;-3)$}
{$(-1;1;-3)$}
{\\True $(2;-1;1)$}
\\loigiai{Vectơ pháp tuyến lấy từ hệ số của $x,y,z$.}
\\end{ex}
\\begin{ex}%[2D1H1-1]
Hàm số $y=x^3-3x^2+4$ nghịch biến trên khoảng nào dưới đây?
\\choice
{$(-\\infty;0)$}
{\\True $(0;2)$}
{$(2;+\\infty)$}
{$(-2;0)$}
\\loigiai{$y'=3x^2-6x<0\\Leftrightarrow 0<x<2$.}
\\end{ex}
\\begin{ex}%[2H5H2-1]
\\immini[thm]{Cho hình chóp $S.ABC$ có $SA$ vuông góc với mặt phẳng $(ABC)$. Góc giữa đường thẳng $SB$ và mặt phẳng $(ABC)$ là
\\haicot
{\\True $\\widehat{SBA}$}
{$\\widehat{SAB}$}
{$\\widehat{BSA}$}
{$\\widehat{SBC}$}
}{
\\begin{tikzpicture}[scale=0.75,line join=round]
\\coordinate[label=left:$A$] (A) at (0,0);
\\coordinate[label=below:$B$] (B) at (1.3,-1.3);
\\coordinate[label=right:$C$] (C) at (3.8,0);
\\coordinate[label=above:$S$] (S) at (0,3);
\\draw (S)--(A)--(B)--(C)--(S)--(B);
\\draw[dashed] (A)--(C);
\\end{tikzpicture}}
\\loigiai{Hình chiếu của $SB$ trên $(ABC)$ là $AB$ nên góc cần tìm là $\\widehat{SBA}$.}
\\end{ex}
\\begin{ex}%[2D3N1-1]
Một mẫu số liệu ghép nhóm có các nhóm $[40;45)$, $[45;50)$, $[50;55)$, $[55;60)$, $[60;65)$. Khoảng biến thiên của mẫu số liệu là
\\choice
{$20$}
{\\True $25$}
{$5$}
{$30$}
\\loigiai{$R=65-40=25$.}
\\end{ex}
\\begin{ex}%[2D1H3-1]
Giá trị lớn nhất của hàm số $y=x^3-3x+2$ trên đoạn $[0;2]$ bằng
\\choice
{$2$}
{$0$}
{$6$}
{\\True $4$}
\\loigiai{$y(0)=2$, $y(1)=0$, $y(2)=4$.}
\\end{ex}
%%@phan tf
\\begin{ex}%[2D1H1-2]
Cho hàm số $f(x)=x^3-3x^2$.
\\choiceTF[t]
{\\True Đạo hàm của hàm số là $f'(x)=3x^2-6x$}
{Hàm số đồng biến trên khoảng $(0;2)$}
{\\True Hàm số đạt cực đại tại $x=0$}
{Giá trị nhỏ nhất của hàm số trên đoạn $[-1;3]$ bằng $-2$}
\\loigiai{
\\begin{itemchoice}
\\itemch Đúng theo quy tắc đạo hàm.
\\itemch $f'(x)<0$ trên $(0;2)$ nên hàm số nghịch biến.
\\itemch $f'$ đổi dấu từ dương sang âm tại $x=0$.
\\itemch $f(-1)=-4$, $f(2)=-4$ nên giá trị nhỏ nhất bằng $-4$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[2D4V3-1]
Một ô tô đang chạy thì hãm phanh, chuyển động chậm dần với vận tốc $v(t)=10-2t$ (m/s), $t$ tính bằng giây kể từ lúc hãm phanh.
\\choiceTF[t]
{\\True Ô tô dừng hẳn sau $5$ giây}
{\\True Tại thời điểm $t=2$, vận tốc ô tô là $6$ m/s}
{\\True Quãng đường ô tô đi được đến khi dừng hẳn là $25$ m}
{Quãng đường ô tô đi được trong $2$ giây đầu là $18$ m}
\\loigiai{
\\begin{itemchoice}
\\itemch $v(t)=0\\Leftrightarrow t=5$.
\\itemch $v(2)=6$.
\\itemch $\\displaystyle\\int_0^5(10-2t)\\,\\mathrm{d}t=25$.
\\itemch $\\displaystyle\\int_0^2(10-2t)\\,\\mathrm{d}t=16$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[2H5H1-2]
Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$.
\\choiceTF[t]
{\\True Mặt phẳng $(ABC)$ có phương trình $\\dfrac{x}{1}+\\dfrac{y}{2}+\\dfrac{z}{3}=1$}
{\\True $\\overrightarrow{AB}=(-1;2;0)$}
{Độ dài đoạn thẳng $AB$ bằng $\\sqrt3$}
{\\True Khoảng cách từ gốc $O$ đến mặt phẳng $(ABC)$ bằng $\\dfrac{6}{7}$}
\\loigiai{
\\begin{itemchoice}
\\itemch Phương trình mặt phẳng theo đoạn chắn.
\\itemch $\\overrightarrow{AB}=B-A=(-1;2;0)$.
\\itemch $AB=\\sqrt{1+4}=\\sqrt5$.
\\itemch $(ABC)\\colon 6x+3y+2z-6=0$ nên $d=\\dfrac{6}{\\sqrt{36+9+4}}=\\dfrac67$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[2D6V2-1]
Một lớp có $60\\%$ học sinh nam, còn lại là nữ. Có $30\\%$ học sinh nam và $50\\%$ học sinh nữ thích môn Toán. Chọn ngẫu nhiên một học sinh.
\\choiceTF[t]
{\\True Xác suất chọn được học sinh nam bằng $0{,}6$}
{\\True Biết học sinh được chọn là nữ, xác suất em đó thích Toán bằng $0{,}5$}
{\\True Xác suất chọn được học sinh thích Toán bằng $0{,}38$}
{Biết học sinh được chọn thích Toán, xác suất đó là học sinh nữ bằng $0{,}4$}
\\loigiai{
\\begin{itemchoice}
\\itemch Theo giả thiết.
\\itemch Theo giả thiết.
\\itemch $0{,}6\\cdot0{,}3+0{,}4\\cdot0{,}5=0{,}38$.
\\itemch Theo công thức Bayes: $\\dfrac{0{,}4\\cdot0{,}5}{0{,}38}=\\dfrac{10}{19}\\approx0{,}53$.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[2D1H2-1]
Giá trị cực đại của hàm số $y=x^3-6x^2+9x+1$ bằng bao nhiêu?
\\shortans[oly]{5}
\\loigiai{$y'=3(x-1)(x-3)$, cực đại tại $x=1$ và $y(1)=5$.}
\\end{ex}
\\begin{ex}%[2D4V3-2]
Tính diện tích hình phẳng giới hạn bởi hai đường $y=x^2$ và $y=2x$ (làm tròn đến hàng phần trăm).
\\shortans[oly]{1,33}
\\loigiai{$S=\\displaystyle\\int_0^2(2x-x^2)\\,\\mathrm{d}x=\\dfrac43\\approx1{,}33$.}
\\end{ex}
\\begin{ex}%[2D1V3-2]
Người ta dùng $40$ m lưới để rào kín một mảnh vườn hình chữ nhật. Diện tích lớn nhất của mảnh vườn bằng bao nhiêu mét vuông?
\\shortans[oly]{100}
\\loigiai{Gọi một cạnh là $x$ thì $S=x(20-x)\\le100$.}
\\end{ex}
\\begin{ex}%[2H5H4-1]
Trong không gian $Oxyz$, tính khoảng cách từ điểm $A(1;2;3)$ đến mặt phẳng $(P)\\colon x+2y-2z+3=0$ (làm tròn đến hàng phần trăm).
\\shortans[oly]{0,67}
\\loigiai{$d=\\dfrac{|1+4-6+3|}{3}=\\dfrac23\\approx0{,}67$.}
\\end{ex}
\\begin{ex}%[2D1V3-3]
Bác An gửi $100$ triệu đồng vào ngân hàng với lãi suất $6\\%$ một năm theo hình thức lãi kép. Sau ít nhất bao nhiêu năm thì số tiền cả gốc lẫn lãi lớn hơn $150$ triệu đồng?
\\shortans[oly]{7}
\\loigiai{$100\\cdot1{,}06^n>150\\Leftrightarrow n>\\log_{1{,}06}1{,}5\\approx6{,}96$.}
\\end{ex}
\\begin{ex}%[2D6H1-1]
Một hộp có $5$ viên bi đỏ và $3$ viên bi xanh. Lấy ngẫu nhiên đồng thời $2$ viên. Tính xác suất để hai viên cùng màu (làm tròn đến hàng phần trăm).
\\shortans[oly]{0,46}
\\loigiai{$P=\\dfrac{\\mathrm{C}_5^2+\\mathrm{C}_3^2}{\\mathrm{C}_8^2}=\\dfrac{13}{28}\\approx0{,}46$.}
\\end{ex}
`,k=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),g=`%%@phan mc
\\begin{ex}%[12DL1N1-1]
Việt Nam nằm ở rìa phía đông của bán đảo Đông Dương, gần trung tâm khu vực nào sau đây?
\\choice
{Đông Bắc Á}
{\\True Đông Nam Á}
{Nam Á}
{Tây Á}
\\loigiai{Việt Nam nằm ở rìa phía đông bán đảo Đông Dương, gần trung tâm khu vực Đông Nam Á, cầu nối giữa đất liền và biển.}
\\end{ex}
\\begin{ex}%[12DL1N2-1]
Tính chất nhiệt đới ẩm gió mùa của khí hậu nước ta được quy định chủ yếu bởi vị trí nằm trong vùng nội chí tuyến bán cầu Bắc và
\\choice
{nằm sâu trong nội địa lục địa Á -- Âu}
{\\True tiếp giáp Biển Đông rộng lớn cùng hoạt động của gió mùa}
{địa hình hoàn toàn bằng phẳng, không có đồi núi}
{chịu ảnh hưởng trực tiếp của dòng biển lạnh ven bờ}
\\loigiai{Biển Đông cung cấp nguồn ẩm dồi dào, kết hợp cơ chế gió mùa tạo nên khí hậu nhiệt đới ẩm gió mùa đặc trưng.}
\\end{ex}
\\begin{ex}%[12DL1H3-1]
Đặc điểm nổi bật của địa hình vùng núi Tây Bắc nước ta là
\\choice
{đồi núi thấp chiếm ưu thế, các cánh cung mở rộng về phía bắc}
{\\True địa hình cao nhất cả nước với các dãy núi hướng tây bắc -- đông nam}
{gồm các khối núi cổ và sơn nguyên bóc mòn rộng lớn}
{đồng bằng châu thổ rộng, bằng phẳng và trũng thấp}
\\loigiai{Tây Bắc có địa hình cao đồ sộ nhất cả nước (dãy Hoàng Liên Sơn, đỉnh Phan-xi-păng) chạy theo hướng tây bắc -- đông nam.}
\\end{ex}
\\begin{ex}%[12DL2N1-1]
Đặc điểm phân bố dân cư ở nước ta hiện nay là
\\choice
{phân bố đồng đều giữa đồng bằng và miền núi}
{\\True tập trung đông đúc ở đồng bằng, ven biển và thưa thớt ở miền núi}
{tỉ lệ dân thành thị cao hơn rất nhiều so với dân nông thôn}
{tập trung chủ yếu ở vùng Tây Nguyên và Trung du miền núi Bắc Bộ}
\\loigiai{Khoảng ba phần tư dân số nước ta tập trung ở đồng bằng và ven biển; miền núi diện tích rộng nhưng dân cư thưa thớt.}
\\end{ex}
\\begin{ex}%[12DL2H2-1]
Trong cơ cấu GDP phân theo khu vực kinh tế của Việt Nam giai đoạn hiện nay, xu hướng chuyển dịch tích cực là
\\choice
{tăng nhanh tỉ trọng nông, lâm nghiệp và thuỷ sản}
{\\True giảm tỉ trọng nông, lâm nghiệp, thuỷ sản; tăng tỉ trọng công nghiệp -- xây dựng và dịch vụ}
{giảm mạnh tỉ trọng công nghiệp chế biến, chế tạo}
{giữ nguyên cơ cấu các ngành kinh tế qua nhiều năm}
\\loigiai{Quá trình công nghiệp hoá làm tỉ trọng khu vực I giảm, tỉ trọng khu vực II (công nghiệp -- xây dựng) và khu vực III (dịch vụ) tăng.}
\\end{ex}
\\begin{ex}%[12DL3N1-1]
Vùng trọng điểm sản xuất lương thực lớn nhất cả nước hiện nay là
\\choice
{Đồng bằng sông Hồng}
{Bắc Trung Bộ}
{\\True Đồng bằng sông Cửu Long}
{Đông Nam Bộ}
\\loigiai{Đồng bằng sông Cửu Long chiếm trên $50\\%$ sản lượng lúa và phần lớn lượng gạo xuất khẩu của cả nước.}
\\end{ex}
\\begin{ex}%[12DL3N2-1]
Cây công nghiệp lâu năm có diện tích và sản lượng lớn nhất ở vùng Tây Nguyên là
\\choice
{chè}
{\\True cà phê}
{điều}
{hồ tiêu}
\\loigiai{Đất đỏ badan màu mỡ và khí hậu cận xích đạo có mùa khô rõ rệt giúp Tây Nguyên trở thành vùng trồng cà phê lớn nhất nước ta.}
\\end{ex}
\\begin{ex}%[12DL3H3-1]
Ngành công nghiệp điện lực của nước ta hiện nay phát triển mạnh các nguồn năng lượng tái tạo (điện mặt trời, điện gió) tập trung nhiều nhất ở vùng nào sau đây?
\\choice
{Trung du và miền núi Bắc Bộ}
{Đồng bằng sông Hồng}
{\\True Duyên hải Nam Trung Bộ}
{Bắc Trung Bộ}
\\loigiai{Duyên hải Nam Trung Bộ (đặc biệt Ninh Thuận, Bình Thuận) có số giờ nắng cao và tốc độ gió lớn, rất thuận lợi cho điện mặt trời và điện gió.}
\\end{ex}
\\begin{ex}%[12DL3N4-1]
Loại hình giao thông vận tải có khối lượng hàng hoá vận chuyển lớn nhất ở nước ta hiện nay là
\\choice
{\\True đường bộ}
{đường sắt}
{đường hàng không}
{đường ống}
\\loigiai{Đường bộ có mạng lưới phủ rộng, linh hoạt nên đảm nhận khối lượng vận chuyển hàng hoá và hành khách lớn nhất.}
\\end{ex}
\\begin{ex}%[12DL4N1-1]
Vùng kinh tế dẫn đầu cả nước về giá trị sản xuất công nghiệp và thu hút vốn đầu tư trực tiếp nước ngoài (FDI) là
\\choice
{Tây Nguyên}
{Bắc Trung Bộ}
{\\True Đông Nam Bộ}
{Đồng bằng sông Cửu Long}
\\loigiai{Đông Nam Bộ có cơ sở hạ tầng hiện đại, lao động trình độ cao và trung tâm kinh tế TP. Hồ Chí Minh nên dẫn đầu về công nghiệp và FDI.}
\\end{ex}
\\begin{ex}%[12DL4H2-1]
Thế mạnh tự nhiên nổi bật để Trung du và miền núi Bắc Bộ phát triển mạnh công nghiệp thuỷ điện là
\\choice
{có nhiều mỏ dầu khí ngoài khơi}
{\\True hệ thống sông ngòi dốc, lưu lượng nước lớn chảy qua địa hình chia cắt mạnh}
{có vùng biển rộng và nhiều vịnh nước sâu}
{đất phù sa màu mỡ trên diện tích rộng lớn}
\\loigiai{Hệ thống sông Hồng (đặc biệt sông Đà) có trữ năng thuỷ điện lớn nhất cả nước (Hoà Bình, Sơn La, Lai Châu).}
\\end{ex}
\\begin{ex}%[12DL4H3-1]
Giải pháp cấp bách hàng đầu để thích ứng với biến đổi khí hậu và xâm nhập mặn ở Đồng bằng sông Cửu Long hiện nay là
\\choice
{chặt phá rừng ngập mặn ven biển để mở rộng đất trồng lúa}
{\\True chuyển đổi cơ cấu mùa vụ, phát triển mô hình lúa -- tôm và xây dựng công trình kiểm soát mặn}
{khai thác tối đa nguồn nước ngầm để tưới tiêu vào mùa khô}
{tập trung phát triển công nghiệp luyện kim nặng ở vùng ven biển}
\\loigiai{Chuyển đổi cơ cấu sản xuất thích ứng tự nhiên (lúa -- tôm, cây ăn quả chịu mặn), bảo vệ rừng ngập mặn và quản lí nguồn nước là giải pháp bền vững.}
\\end{ex}
%%@phan tf
\\begin{ex}%[12DL1V1-1]
Cho bảng số liệu nhiệt độ trung bình tháng (đơn vị: $^\\circ\\text{C}$) tại hai trạm khí tượng của nước ta:
\\begin{center}
\\begin{tabular}{|l|c|c|c|c|}
\\hline
\\textbf{Trạm khí tượng} & \\textbf{Tháng 1} & \\textbf{Tháng 4} & \\textbf{Tháng 7} & \\textbf{Tháng 10} \\\\
\\hline
Hà Nội (Láng) & $16{,}6$ & $24{,}2$ & $29{,}4$ & $25{,}1$ \\\\
\\hline
TP. Hồ Chí Minh (Tân Sơn Nhất) & $26{,}4$ & $29{,}3$ & $27{,}7$ & $27{,}2$ \\\\
\\hline
\\end{tabular}
\\end{center}
\\choiceTF[t]
{\\True Nhiệt độ tháng 1 ở Hà Nội thấp hơn nhiều so với TP. Hồ Chí Minh do ảnh hưởng của gió mùa Đông Bắc}
{\\True Biên độ nhiệt độ trung bình năm ở Hà Nội lớn hơn ở TP. Hồ Chí Minh}
{Cả hai trạm đều có nhiệt độ trung bình tháng cao nhất rơi vào tháng 7}
{\\True Bảng số liệu phản ánh rõ sự phân hoá khí hậu theo chiều Bắc -- Nam ở nước ta}
\\loigiai{
\\begin{itemchoice}
\\itemch Miền Bắc chịu tác động trực tiếp của gió mùa Đông Bắc tạo mùa đông lạnh ($16{,}6^\\circ\\text{C}$).
\\itemch Biên độ nhiệt ở Hà Nội là $12{,}8^\\circ\\text{C}$, lớn hơn rất nhiều so với TP. Hồ Chí Minh ($2{,}9^\\circ\\text{C}$).
\\itemch Ở TP. Hồ Chí Minh, nhiệt độ cao nhất vào tháng 4 ($29{,}3^\\circ\\text{C}$), không phải tháng 7.
\\itemch Sự khác biệt rõ về nền nhiệt mùa đông và biên độ nhiệt thể hiện quy luật phân hoá Bắc -- Nam.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12DL2V1-1]
\\immini[thm]{Cho biểu đồ bên thể hiện tỉ trọng cơ cấu GDP phân theo khu vực kinh tế của nước ta năm 2010 và năm 2023 (đơn vị: $\\%$, không gồm thuế sản phẩm).}{
\\begin{tikzpicture}[scale=0.68]
\\draw[->] (0,0)--(5.6,0);
\\draw[->] (0,0)--(0,3.2) node[above]{\\scriptsize $\\%$};
\\fill[sangdam] (0.5,0) rectangle (1.1,0.92); \\node[above,scale=0.72] at (0.8,0.92) {$18{,}4$};
\\fill[sangvua] (1.15,0) rectangle (1.75,1.85); \\node[above,scale=0.72] at (1.45,1.85) {$37{,}0$};
\\fill[sangphu] (1.8,0) rectangle (2.4,2.23); \\node[above,scale=0.72] at (2.1,2.23) {$44{,}6$};
\\node[below,scale=0.8] at (1.45,0) {2010};
\\fill[sangdam] (3.1,0) rectangle (3.7,0.65); \\node[above,scale=0.72] at (3.4,0.65) {$13{,}0$};
\\fill[sangvua] (3.75,0) rectangle (4.35,2.05); \\node[above,scale=0.72] at (4.05,2.05) {$41{,}0$};
\\fill[sangphu] (4.4,0) rectangle (5.0,2.30); \\node[above,scale=0.72] at (4.7,2.30) {$46{,}0$};
\\node[below,scale=0.8] at (4.05,0) {2023};
\\node[right,scale=0.68] at (0.1,-0.85) {\\textcolor{sangdam}{$\\blacksquare$} Nông--lâm--thuỷ sản\\ \\ \\textcolor{sangvua}{$\\blacksquare$} CN--XD\\ \\ \\textcolor{sangphu}{$\\blacksquare$} Dịch vụ};
\\end{tikzpicture}}
\\choiceTF[t]
{\\True Trong giai đoạn 2010--2023, tỉ trọng khu vực nông, lâm nghiệp và thuỷ sản giảm $5{,}4\\%$}
{\\True Khu vực dịch vụ luôn chiếm tỉ trọng cao nhất trong cơ cấu GDP ở cả hai mốc thời gian}
{Tỉ trọng khu vực công nghiệp và xây dựng giảm liên tục trong giai đoạn 2010--2023}
{\\True Xu hướng chuyển dịch trên phù hợp với định hướng công nghiệp hoá, hiện đại hoá đất nước}
\\loigiai{
\\begin{itemchoice}
\\itemch Tỉ trọng nông -- lâm -- thuỷ sản giảm từ $18{,}4\\%$ xuống $13{,}0\\%$ (giảm $5{,}4\\%$).
\\itemch Dịch vụ chiếm $44{,}6\\%$ (2010) và $46{,}0\\%$ (2023), cao nhất trong ba khu vực.
\\itemch Công nghiệp -- xây dựng tăng từ $37{,}0\\%$ lên $41{,}0\\%$, không phải giảm.
\\itemch Giảm tỉ trọng nông nghiệp, tăng công nghiệp và dịch vụ phản ánh rõ tiến trình công nghiệp hoá.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12DL3V1-1]
Cho thông tin về ngành thuỷ sản của Việt Nam giai đoạn gần đây: sản lượng thuỷ sản liên tục tăng mạnh, trong đó sản lượng nuôi trồng tăng nhanh hơn và chiếm tỉ trọng cao hơn sản lượng khai thác; các mặt hàng xuất khẩu chủ lực gồm tôm nước lợ và cá tra nuôi tập trung chủ yếu ở Đồng bằng sông Cửu Long.
\\choiceTF[t]
{\\True Nuôi trồng thuỷ sản hiện nay đóng vai trò chủ đạo trong cơ cấu sản lượng thuỷ sản nước ta}
{\\True Đồng bằng sông Cửu Long là vùng nuôi trồng thuỷ sản lớn nhất cả nước}
{Hoạt động khai thác thuỷ sản hoàn toàn không còn giá trị kinh tế đối với các tỉnh ven biển}
{\\True Việc áp dụng công nghệ nuôi sạch và truy xuất nguồn gốc giúp nâng cao giá trị xuất khẩu thuỷ sản Việt Nam}
\\loigiai{
\\begin{itemchoice}
\\itemch Sản lượng nuôi trồng tăng nhanh và chiếm tỉ trọng lớn hơn khai thác.
\\itemch ĐBSCL có hệ thống sông rạch, bãi triều rộng lớn, dẫn đầu về sản lượng tôm và cá tra.
\\itemch Khai thác xa bờ vẫn giữ vai trò quan trọng cả về kinh tế biển lẫn bảo vệ chủ quyền.
\\itemch Tiêu chuẩn an toàn thực phẩm và truy xuất nguồn gốc là yêu cầu thiết yếu tại các thị trường xuất khẩu lớn.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12DL4V1-1]
Cho thông tin về ngành du lịch Việt Nam: nước ta có nhiều di sản thiên nhiên và văn hoá thế giới được UNESCO công nhận (Vịnh Hạ Long, Phong Nha -- Kẻ Bàng, Quần thể di tích Cố đô Huế, Phố cổ Hội An\\ldots), đường bờ biển dài hơn $3260\\text{ km}$ cùng nền ẩm thực phong phú.
\\choiceTF[t]
{\\True Việt Nam có tài nguyên du lịch phong phú gồm cả tài nguyên du lịch tự nhiên và tài nguyên du lịch văn hoá}
{\\True Phát triển du lịch biển đảo là một trong những thế mạnh nổi bật của vùng Duyên hải miền Trung}
{Doanh thu du lịch không chịu ảnh hưởng của hạ tầng giao thông và chất lượng nguồn nhân lực}
{\\True Phát triển du lịch xanh gắn với bảo tồn di sản là hướng đi bền vững của du lịch Việt Nam}
\\loigiai{
\\begin{itemchoice}
\\itemch Các di sản thiên nhiên, bãi biển và di tích lịch sử, ẩm thực tạo nên tài nguyên du lịch đa dạng.
\\itemch Duyên hải miền Trung có nhiều bãi biển đẹp, vịnh nổi tiếng thuận lợi phát triển du lịch biển đảo.
\\itemch Hạ tầng giao thông, cơ sở lưu trú và chất lượng nhân lực quyết định sức cạnh tranh của ngành du lịch.
\\itemch Du lịch xanh vừa tăng trưởng kinh tế vừa bảo vệ môi trường và bản sắc văn hoá lâu dài.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[12DL1V2-1]
Nhiệt độ trung bình tháng nóng nhất tại một trạm khí tượng là $29{,}4^\\circ\\text{C}$ và tháng lạnh nhất là $16{,}6^\\circ\\text{C}$. Biên độ nhiệt độ trung bình năm tại trạm này là bao nhiêu độ C?
\\shortans[oly]{12,8}
\\loigiai{Biên độ nhiệt độ năm bằng hiệu nhiệt độ tháng cao nhất và thấp nhất: $29{,}4 - 16{,}6 = 12{,}8^\\circ\\text{C}$.}
\\end{ex}
\\begin{ex}%[12DL1H1-1]
Lượng mưa bốn tháng cao điểm mùa mưa tại một địa phương lần lượt là $280\\text{ mm}$, $315\\text{ mm}$, $340\\text{ mm}$ và $265\\text{ mm}$. Tổng lượng mưa của bốn tháng này bằng bao nhiêu milimét ($\\mathrm{mm}$)?
\\shortans[oly]{1200}
\\loigiai{Tổng lượng mưa là $280 + 315 + 340 + 265 = 1200\\text{ mm}$.}
\\end{ex}
\\begin{ex}%[12DL2H1-1]
Năm 2023, dân số Việt Nam khoảng $100{,}3\\text{ triệu người}$ và diện tích tự nhiên là $331\\,344\\text{ km}^2$. Mật độ dân số trung bình của nước ta là bao nhiêu $\\text{người/km}^2$ (làm tròn kết quả đến hàng đơn vị)?
\\shortans[oly]{303}
\\loigiai{Mật độ dân số $= \\dfrac{100\\,300\\,000}{331\\,344} \\approx 302{,}7 \\approx 303\\text{ người/km}^2$.}
\\end{ex}
\\begin{ex}%[12DL2V2-1]
Trong tổng số $100{,}3\\text{ triệu dân}$ của một quốc gia có $38{,}2\\text{ triệu người}$ sinh sống ở khu vực thành thị. Tỉ lệ dân thành thị bằng bao nhiêu phần trăm (làm tròn kết quả đến chữ số hàng phần mười)?
\\shortans[oly]{38,1}
\\loigiai{Tỉ lệ dân thành thị $= \\dfrac{38{,}2}{100{,}3}\\cdot 100\\% \\approx 38{,}09\\% \\approx 38{,}1\\%$.}
\\end{ex}
\\begin{ex}%[12DL3H1-1]
Năm 2023, trị giá xuất khẩu hàng hoá của Việt Nam đạt $354{,}7\\text{ tỉ USD}$ và trị giá nhập khẩu đạt $326{,}4\\text{ tỉ USD}$. Cán cân xuất nhập khẩu hàng hoá của nước ta đạt bao nhiêu tỉ USD?
\\shortans[oly]{28,3}
\\loigiai{Cán cân xuất nhập khẩu $= \\text{Xuất khẩu} - \\text{Nhập khẩu} = 354{,}7 - 326{,}4 = 28{,}3\\text{ tỉ USD}$ (xuất siêu).}
\\end{ex}
\\begin{ex}%[12DL3V2-1]
Năm 2023, diện tích gieo trồng lúa cả nước đạt $7{,}1\\text{ triệu ha}$ và tổng sản lượng lúa đạt $43{,}5\\text{ triệu tấn}$. Năng suất lúa trung bình đạt bao nhiêu tạ/ha (làm tròn kết quả đến chữ số hàng phần mười)?
\\shortans[oly]{61,3}
\\loigiai{Đổi $43{,}5\\text{ triệu tấn} = 435\\text{ triệu tạ}$. Năng suất $= \\dfrac{435}{7{,}1} \\approx 61{,}27 \\approx 61{,}3\\text{ tạ/ha}$.}
\\end{ex}
`,_=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),e=`%%@phan mc
\\begin{ex}%[12KT1N1-1]
Chỉ tiêu nào sau đây thường được sử dụng để đo lường tổng giá trị bằng tiền của tất cả hàng hoá và dịch vụ cuối cùng được sản xuất ra trên lãnh thổ một quốc gia trong một thời kì nhất định?
\\choice
{\\True Tổng sản phẩm quốc nội (GDP)}
{Chỉ số phát triển con người (HDI)}
{Tỉ lệ thất nghiệp tự nhiên}
{Cán cân thanh toán quốc tế}
\\loigiai{GDP (Gross Domestic Product) phản ánh tổng giá trị hàng hoá, dịch vụ cuối cùng sản xuất trong phạm vi lãnh thổ quốc gia trong một năm.}
\\end{ex}
\\begin{ex}%[12KT1H2-1]
Phát triển kinh tế khác với tăng trưởng kinh tế ở chỗ phát triển kinh tế bao gồm tăng trưởng kinh tế gắn liền với chuyển dịch cơ cấu kinh tế hợp lí và
\\choice
{tăng cường khai thác tài nguyên không tái tạo}
{\\True tiến bộ, công bằng xã hội và nâng cao chất lượng cuộc sống}
{giảm mạnh đầu tư cho giáo dục và y tế}
{hạn chế mọi hoạt động thương mại quốc tế}
\\loigiai{Phát triển kinh tế là quá trình tăng tiến toàn diện cả về quy mô sản lượng, cơ cấu kinh tế và tiến bộ xã hội.}
\\end{ex}
\\begin{ex}%[12KT2N1-1]
Việc hai quốc gia kí kết Hiệp định thương mại tự do với nhau thuộc cấp độ hội nhập kinh tế quốc tế nào sau đây?
\\choice
{\\True Hội nhập song phương}
{Hội nhập khu vực}
{Hội nhập toàn cầu}
{Hội nhập nội địa}
\\loigiai{Hội nhập giữa hai quốc gia với nhau là hội nhập kinh tế song phương.}
\\end{ex}
\\begin{ex}%[12KT3N1-1]
Loại hình bảo hiểm do Nhà nước tổ chức, nhằm bù đắp một phần thu nhập của người lao động khi bị ốm đau, thai sản, tai nạn lao động hoặc hết tuổi lao động là
\\choice
{bảo hiểm thương mại tài sản}
{\\True bảo hiểm xã hội}
{bảo hiểm trách nhiệm dân sự xe cơ giới}
{bảo hiểm du lịch quốc tế}
\\loigiai{Bảo hiểm xã hội là trụ cột quan trọng của hệ thống an sinh xã hội nhằm bảo vệ thu nhập cho người lao động.}
\\end{ex}
\\begin{ex}%[12KT3H2-1]
Chính sách hỗ trợ học bổng, miễn giảm học phí cho học sinh thuộc hộ nghèo, vùng đặc biệt khó khăn thuộc nhóm chính sách nào trong hệ thống an sinh xã hội?
\\choice
{Chính sách việc làm}
{Chính sách bảo hiểm thất nghiệp}
{\\True Chính sách dịch vụ xã hội cơ bản}
{Chính sách điều tiết lãi suất ngân hàng}
\\loigiai{Hỗ trợ tiếp cận giáo dục, y tế, nhà ở, nước sạch thuộc nhóm chính sách bảo đảm các dịch vụ xã hội cơ bản.}
\\end{ex}
\\begin{ex}%[12KT4N1-1]
Trong bước lập kế hoạch kinh doanh, việc đánh giá điểm mạnh, điểm yếu, cơ hội và thách thức của chủ thể kinh doanh thường được gọi là phân tích
\\choice
{\\True SWOT}
{GDP}
{CPI}
{FDI}
\\loigiai{Mô hình SWOT (Strengths, Weaknesses, Opportunities, Threats) giúp doanh nghiệp xác định rõ lợi thế và rủi ro trước khi kinh doanh.}
\\end{ex}
\\begin{ex}%[12KT5N1-1]
Doanh nghiệp lắp đặt hệ thống xử lí nước thải đạt chuẩn trước khi xả ra môi trường và tổ chức trồng cây xanh cộng đồng là đang thực hiện hình thức trách nhiệm xã hội nào?
\\choice
{Trách nhiệm kinh tế thuần tuý}
{\\True Trách nhiệm pháp lí và đạo đức -- nhân văn}
{Trách nhiệm độc quyền thị trường}
{Trách nhiệm quảng bá thương hiệu bắt buộc}
\\loigiai{Tuân thủ quy định bảo vệ môi trường là trách nhiệm pháp lí; chủ động hoạt động vì cộng đồng thể hiện trách nhiệm đạo đức, nhân văn.}
\\end{ex}
\\begin{ex}%[12KT6N1-1]
Nguyên tắc cơ bản để quản lí thu, chi trong gia đình hiệu quả là
\\choice
{chi tiêu vượt quá thu nhập hằng tháng để nâng cao mức sống}
{không cần lập kế hoạch hay ghi chép các khoản chi nhỏ}
{\\True cân đối giữa thu nhập và chi tiêu, ưu tiên khoản thiết yếu và có khoản tiết kiệm dự phòng}
{dùng toàn bộ thu nhập đầu tư vào một kênh rủi ro cao}
\\loigiai{Quản lí tài chính gia đình lành mạnh đòi hỏi chi tiêu hợp lí trong khả năng thu nhập và luôn duy trì quỹ dự phòng.}
\\end{ex}
\\begin{ex}%[12KT7N1-1]
Theo quy định của pháp luật Việt Nam, công dân có quyền tự do kinh doanh trong những ngành, nghề mà
\\choice
{\\True pháp luật không cấm}
{cá nhân tự đặt ra quy định riêng}
{không cần đăng kí và không phải nộp thuế}
{chỉ dành riêng cho cơ quan nhà nước}
\\loigiai{Hiến pháp 2013 quy định mọi người có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm.}
\\end{ex}
\\begin{ex}%[12KT7H2-1]
Quyền sở hữu tài sản của công dân bao gồm ba quyền năng cơ bản nào sau đây?
\\choice
{Quyền mượn, quyền thuê và quyền giữ hộ}
{\\True Quyền chiếm hữu, quyền sử dụng và quyền định đoạt}
{Quyền khiếu nại, quyền tố cáo và quyền bầu cử}
{Quyền kinh doanh, quyền nộp thuế và quyền lao động}
\\loigiai{Theo Bộ luật Dân sự, quyền sở hữu gồm quyền chiếm hữu, quyền sử dụng và quyền định đoạt tài sản theo quy định pháp luật.}
\\end{ex}
\\begin{ex}%[12KT8N1-1]
Theo Luật Hôn nhân và Gia đình, vợ và chồng có quyền, nghĩa vụ ngang nhau về mọi mặt trong gia đình thể hiện nguyên tắc nào?
\\choice
{\\True Bình đẳng trong hôn nhân và gia đình}
{Tự do chuyển nhượng tài sản chung không cần thoả thuận}
{Ưu tiên quyền quyết định thuộc về người có thu nhập cao hơn}
{Phân công cứng nhắc vai trò theo giới tính}
\\loigiai{Pháp luật bảo đảm sự bình đẳng giữa vợ và chồng trong quan hệ nhân thân cũng như quan hệ tài sản.}
\\end{ex}
\\begin{ex}%[12KT9N1-1]
Theo Công ước Liên hợp quốc về Luật Biển năm 1982 (UNCLOS 1982), chiều rộng lãnh hải của quốc gia ven biển được tính từ đường cơ sở ra phía biển không vượt quá bao nhiêu hải lí?
\\choice
{$6$ hải lí}
{\\True $12$ hải lí}
{$24$ hải lí}
{$200$ hải lí}
\\loigiai{UNCLOS 1982 quy định lãnh hải có chiều rộng tối đa $12$ hải lí tính từ đường cơ sở; vùng đặc quyền kinh tế rộng tới $200$ hải lí.}
\\end{ex}
%%@phan tf
\\begin{ex}%[12KT4V1-1]
Đọc tình huống sau: Sau khi tốt nghiệp đại học ngành nông nghiệp, anh M lập kế hoạch khởi nghiệp sản xuất rau thuỷ canh sạch tại quê nhà. Anh khảo sát nhu cầu người tiêu dùng tại địa phương, huy động vốn tiết kiệm kết hợp vay ưu đãi thanh niên khởi nghiệp, đăng kí hộ kinh doanh đúng quy định, thực hiện kê khai thuế đầy đủ và tuyển thêm $5$ lao động địa phương có kí hợp đồng lao động, đóng bảo hiểm xã hội.
\\choiceTF[t]
{\\True Việc khảo sát nhu cầu thị trường trước khi sản xuất giúp anh M giảm thiểu rủi ro trong kinh doanh}
{\\True Đăng kí hộ kinh doanh và kê khai nộp thuế đầy đủ thể hiện anh M thực hiện tốt nghĩa vụ công dân về kinh doanh và thuế}
{Anh M có thể tự ý không đóng bảo hiểm xã hội cho $5$ lao động dù đã kí hợp đồng lao động không xác định thời hạn}
{\\True Hoạt động khởi nghiệp của anh M tạo thêm việc làm và góp phần thực hiện trách nhiệm xã hội tại địa phương}
\\loigiai{
\\begin{itemchoice}
\\itemch Phân tích thị trường là bước thiết yếu trong lập kế hoạch kinh doanh.
\\itemch Kinh doanh đúng ngành nghề đăng kí và nộp thuế trung thực là nghĩa vụ bắt buộc theo pháp luật.
\\itemch Người sử dụng lao động có nghĩa vụ tham gia bảo hiểm xã hội bắt buộc cho người lao động có hợp đồng theo luật định.
\\itemch Tạo việc làm, sản xuất nông sản sạch đem lại giá trị kinh tế và lợi ích cộng đồng.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12KT6V1-1]
Đọc tình huống sau: Gia đình chị H có tổng thu nhập hằng tháng là $24$ triệu đồng. Chị H lập bảng kế hoạch chi tiêu hằng tháng gồm: $12$ triệu đồng cho chi phí thiết yếu (ăn uống, điện nước, học phí của con), $4$ triệu đồng cho sinh hoạt linh hoạt và chăm sóc sức khoẻ, $5$ triệu đồng gửi tiết kiệm dự phòng, còn $3$ triệu đồng dành cho quỹ giáo dục dài hạn.
\\choiceTF[t]
{\\True Gia đình chị H đã biết phân loại các khoản chi thiết yếu và không thiết yếu một cách hợp lí}
{\\True Tỉ lệ dành cho tiết kiệm và quỹ dài hạn chiếm hơn $30\\%$ tổng thu nhập hằng tháng}
{Gia đình chị H đang chi tiêu thâm hụt vì tổng các khoản phân bổ lớn hơn thu nhập}
{\\True Duy trì quỹ dự phòng giúp gia đình chủ động ứng phó khi gặp rủi ro bất ngờ về sức khoẻ hoặc thu nhập}
\\loigiai{
\\begin{itemchoice}
\\itemch Bảng phân bổ tách bạch rõ nhóm thiết yếu, linh hoạt, dự phòng và đầu tư tương lai.
\\itemch Tổng tiết kiệm và quỹ dài hạn là $8/24 \\approx 33{,}3\\% > 30\\%$.
\\itemch Tổng phân bổ $12 + 4 + 5 + 3 = 24$ triệu đồng, cân đối đúng bằng thu nhập.
\\itemch Quỹ dự phòng tạo lưới an toàn tài chính cho gia đình trước các biến cố.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12KT7V1-1]
Đọc tình huống sau: Ông K cho anh T thuê một căn nhà thuộc quyền sở hữu hợp pháp của mình theo hợp đồng công chứng thời hạn $2$ năm để ở. Sau $6$ tháng, chưa có sự đồng ý bằng văn bản của ông K, anh T tự ý phá dỡ bức tường ngăn phòng để mở tiệm sửa xe và cho người khác thuê lại tầng hai.
\\choiceTF[t]
{\\True Trong thời hạn thuê hợp pháp, anh T có quyền chiếm hữu và sử dụng căn nhà đúng mục đích đã thoả thuận}
{\\True Ông K vẫn là chủ sở hữu có đầy đủ quyền định đoạt đối với căn nhà}
{Anh T có quyền tự ý cải tạo kết cấu nhà và cho thuê lại mà không cần báo với ông K}
{\\True Ông K có quyền yêu cầu anh T chấm dứt hành vi vi phạm hợp đồng và bồi thường thiệt hại nếu có}
\\loigiai{
\\begin{itemchoice}
\\itemch Người thuê chỉ được sử dụng tài sản theo đúng mục đích ghi trong hợp đồng thuê.
\\itemch Cho thuê tài sản không làm mất quyền sở hữu của chủ tài sản.
\\itemch Tự ý sửa đổi kết cấu và cho thuê lại khi chưa có sự đồng ý của chủ sở hữu là vi phạm nghĩa vụ tôn trọng tài sản của người khác.
\\itemch Chủ sở hữu được pháp luật bảo vệ, có quyền yêu cầu khắc phục và bồi thường thiệt hại do vi phạm hợp đồng.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12KT9V1-1]
Đọc tình huống sau: Hai quốc gia X và Y đều là thành viên của Công ước Liên hợp quốc về Luật Biển năm 1982 (UNCLOS 1982) và Tổ chức Thương mại Thế giới (WTO). Khi phát sinh tranh chấp về thuế chống bán phá giá đối với mặt hàng thuỷ sản xuất khẩu, đại diện hai nước đã tiến hành tham vấn song phương và tuân thủ cơ chế giải quyết tranh chấp của WTO.
\\choiceTF[t]
{\\True Việc giải quyết tranh chấp thông qua tham vấn và cơ chế của WTO phù hợp với nguyên tắc giải quyết tranh chấp quốc tế bằng biện pháp hoà bình}
{\\True Các hiệp định thương mại quốc tế mà quốc gia đã kí kết, phê chuẩn tạo ra quyền và nghĩa vụ ràng buộc đối với các bên}
{Một quốc gia thành viên WTO có thể tự ý áp thuế phân biệt đối xử tuỳ tiện trái với cam kết quốc tế}
{\\True Tuân thủ pháp luật quốc tế góp phần tạo môi trường thương mại minh bạch, ổn định và cùng có lợi}
\\loigiai{
\\begin{itemchoice}
\\itemch Giải quyết tranh chấp bằng thương lượng, tham vấn và cơ chế tài phán quốc tế là nguyên tắc cơ bản của luật pháp quốc tế.
\\itemch Nguyên tắc tận tâm thực hiện cam kết quốc tế (\\textit{Pacta sunt servanda}) ràng buộc các quốc gia thành viên.
\\itemch Nguyên tắc đối xử tối huệ quốc và minh bạch của WTO nghiêm cấm phân biệt đối xử tuỳ tiện.
\\itemch Pháp luật quốc tế bảo vệ quyền lợi chính đáng của doanh nghiệp và thúc đẩy thương mại bền vững.
\\end{itemchoice}}
\\end{ex}
`,C=Object.freeze(Object.defineProperty({__proto__:null,default:e},Symbol.toStringTag,{value:"Module"})),a=`%%@phan mc
\\begin{ex}%[12HH1N1-1]
Công thức cấu tạo thu gọn của ester ethyl acetate là
\\choice
{$\\mathrm{HCOOC_2H_5}$}
{\\True $\\mathrm{CH_3COOC_2H_5}$}
{$\\mathrm{CH_3COOCH_3}$}
{$\\mathrm{C_2H_5COOCH_3}$}
\\loigiai{Ethyl acetate được tạo từ acetic acid ($\\mathrm{CH_3COOH}$) và ethanol ($\\mathrm{C_2H_5OH}$) nên có công thức $\\mathrm{CH_3COOC_2H_5}$.}
\\end{ex}
\\begin{ex}%[12HH1H2-1]
Đun nóng chất béo tristearin với dung dịch $\\mathrm{NaOH}$ dư thu được glycerol và muối có công thức là
\\choice
{\\True $\\mathrm{C_{17}H_{35}COONa}$}
{$\\mathrm{C_{15}H_{31}COONa}$}
{$\\mathrm{C_{17}H_{33}COONa}$}
{$\\mathrm{C_{17}H_{31}COONa}$}
\\loigiai{Tristearin là $(\\mathrm{C_{17}H_{35}COO)_3C_3H_5}$, thuỷ phân trong $\\mathrm{NaOH}$ tạo sodium stearate $\\mathrm{C_{17}H_{35}COONa}$.}
\\end{ex}
\\begin{ex}%[12HH2N1-1]
Carbohydrate nào sau đây thuộc loại disaccharide, có nhiều trong cây mía và củ cải đường?
\\choice
{Glucose}
{Fructose}
{\\True Saccharose}
{Cellulose}
\\loigiai{Saccharose ($\\mathrm{C_{12}H_{22}O_{11}}$) là disaccharide phổ biến trong cây mía và củ cải đường.}
\\end{ex}
\\begin{ex}%[12HH2H2-1]
Để phân biệt dung dịch glucose và dung dịch fructose, có thể dùng thuốc thử nào sau đây?
\\choice
{$\\mathrm{Cu(OH)_2}$ ở nhiệt độ thường}
{Thuốc thử Tollens}
{\\True Nước bromine ($\\mathrm{Br_2}$)}
{Dung dịch $\\mathrm{NaOH}$}
\\loigiai{Glucose có nhóm aldehyde ($\\mathrm{-CHO}$) nên làm mất màu nước bromine, còn fructose không làm mất màu nước bromine.}
\\end{ex}
\\begin{ex}%[12HH3N1-1]
Hợp chất nào sau đây thuộc loại amine bậc hai?
\\choice
{$\\mathrm{CH_3NH_2}$}
{\\True $\\mathrm{CH_3-NH-CH_3}$}
{$(\\mathrm{CH_3)_3N}$}
{$\\mathrm{C_6H_5NH_2}$}
\\loigiai{Dimethylamine ($\\mathrm{CH_3-NH-CH_3}$) có nguyên tử N liên kết trực tiếp với hai gốc hydrocarbon nên là amine bậc hai.}
\\end{ex}
\\begin{ex}%[12HH3H2-1]
Dung dịch chất nào sau đây làm giấy quỳ tím chuyển sang màu xanh?
\\choice
{Glycine}
{Alanine}
{Glutamic acid}
{\\True Lysine}
\\loigiai{Lysine có hai nhóm $\\mathrm{-NH_2}$ và một nhóm $\\mathrm{-COOH}$ nên dung dịch có môi trường base, làm quỳ tím hoá xanh.}
\\end{ex}
\\begin{ex}%[12HH4N1-1]
Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?
\\choice
{Polyethylene (PE)}
{Poly(vinyl chloride) (PVC)}
{\\True Nylon-6,6}
{Polystyrene (PS)}
\\loigiai{Nylon-6,6 được tổng hợp bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid.}
\\end{ex}
\\begin{ex}%[12HH5N1-1]
Trong pin Galvani $\\mathrm{Zn-Cu}$, quá trình oxi hoá xảy ra ở điện cực nào?
\\choice
{\\True Điện cực $\\mathrm{Zn}$ (anode)}
{Điện cực $\\mathrm{Cu}$ (cathode)}
{Cầu muối}
{Cả hai điện cực}
\\loigiai{Do $E^\\circ_{\\mathrm{Zn^{2+}/Zn}} < E^\\circ_{\\mathrm{Cu^{2+}/Cu}}$, tại anode $\\mathrm{Zn}$ xảy ra quá trình oxi hoá: $\\mathrm{Zn} \\to \\mathrm{Zn^{2+}} + 2\\mathrm{e}$.}
\\end{ex}
\\begin{ex}%[12HH5H2-1]
Khi điện phân dung dịch $\\mathrm{CuSO_4}$ bằng điện cực trơ, sản phẩm thu được ở cathode (cực âm) là
\\choice
{khí $\\mathrm{O_2}$}
{\\True kim loại $\\mathrm{Cu}$}
{khí $\\mathrm{H_2}$}
{khí $\\mathrm{SO_2}$}
\\loigiai{Tại cathode xảy ra quá trình khử ion $\\mathrm{Cu^{2+}}$: $\\mathrm{Cu^{2+}} + 2\\mathrm{e} \\to \\mathrm{Cu}$.}
\\end{ex}
\\begin{ex}%[12HH6N1-1]
Kim loại nào sau đây có độ dẫn điện tốt nhất trong các kim loại?
\\choice
{$\\mathrm{Cu}$}
{$\\mathrm{Au}$}
{\\True $\\mathrm{Ag}$}
{$\\mathrm{Al}$}
\\loigiai{Thứ tự độ dẫn điện giảm dần của các kim loại tiêu biểu: $\\mathrm{Ag} > \\mathrm{Cu} > \\mathrm{Au} > \\mathrm{Al} > \\mathrm{Fe}$.}
\\end{ex}
\\begin{ex}%[12HH7N1-1]
Chất nào sau đây có thể dùng để làm mềm nước có tính cứng vĩnh cửu?
\\choice
{$\\mathrm{HCl}$}
{$\\mathrm{NaCl}$}
{\\True $\\mathrm{Na_2CO_3}$}
{$\\mathrm{Ca(OH)_2}$}
\\loigiai{Ion $\\mathrm{CO_3^{2-}}$ trong $\\mathrm{Na_2CO_3}$ kết tủa cả $\\mathrm{Ca^{2+}}$ và $\\mathrm{Mg^{2+}}$ tạo $\\mathrm{CaCO_3}\\downarrow$, $\\mathrm{MgCO_3}\\downarrow$, làm mềm được nước cứng vĩnh cửu.}
\\end{ex}
\\begin{ex}%[12HH8N1-1]
Số phối tử liên kết với nguyên tử trung tâm $\\mathrm{Cu^{2+}}$ trong phức chất $[\\mathrm{Cu(NH_3)_4(H_2O)_2}]^{2+}$ là
\\choice
{$2$}
{$4$}
{\\True $6$}
{$8$}
\\loigiai{Phức chất chứa $4$ phối tử $\\mathrm{NH_3}$ và $2$ phối tử $\\mathrm{H_2O}$, tổng cộng $6$ phối tử (dạng bát diện).}
\\end{ex}
%%@phan tf
\\begin{ex}%[12HH1V1-1]
Trong phòng thí nghiệm, một nhóm học sinh tiến hành tổng hợp ethyl acetate bằng cách đun hồi lưu $6{,}0\\text{ g}$ acetic acid với $6{,}9\\text{ g}$ ethanol có xúc tác $\\mathrm{H_2SO_4}$ đặc. Sau khi tách và làm khô thu được $6{,}6\\text{ g}$ ethyl acetate.
\\choiceTF[t]
{\\True Phản ứng ester hoá giữa acetic acid và ethanol là phản ứng thuận nghịch}
{\\True $\\mathrm{H_2SO_4}$ đặc vừa đóng vai trò xúc tác vừa hút nước giúp tăng hiệu suất tạo ester}
{Hiệu suất phản ứng ester hoá trong thí nghiệm trên được tính theo lượng ethanol}
{\\True Hiệu suất của phản ứng tổng hợp ethyl acetate đạt $75\\%$}
\\loigiai{
\\begin{itemchoice}
\\itemch Phản ứng ester hoá $\\mathrm{CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O}$ là phản ứng thuận nghịch.
\\itemch $\\mathrm{H_2SO_4}$ đặc xúc tác và hấp thụ $\\mathrm{H_2O}$, làm cân bằng chuyển dịch theo chiều thuận.
\\itemch $n_{\\mathrm{CH_3COOH}} = \\dfrac{6{,}0}{60} = 0{,}10\\text{ mol} < n_{\\mathrm{C_2H_5OH}} = \\dfrac{6{,}9}{46} = 0{,}15\\text{ mol}$ nên hiệu suất phải tính theo acetic acid.
\\itemch $n_{\\text{ester}} = \\dfrac{6{,}6}{88} = 0{,}075\\text{ mol} \\Rightarrow H = \\dfrac{0{,}075}{0{,}10}\\cdot 100\\% = 75\\%$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12HH5V1-1]
Cho pin điện hoá $\\mathrm{Zn-Ag}$ hoạt động ở điều kiện chuẩn. Biết thế điện cực chuẩn $E^\\circ_{\\mathrm{Zn^{2+}/Zn}} = -0{,}76\\text{ V}$ và $E^\\circ_{\\mathrm{Ag^+/Ag}} = +0{,}80\\text{ V}$.
\\choiceTF[t]
{\\True Thanh $\\mathrm{Zn}$ đóng vai trò cực âm (anode), thanh $\\mathrm{Ag}$ đóng vai trò cực dương (cathode)}
{\\True Phản ứng hoá học xảy ra trong pin là $\\mathrm{Zn} + 2\\mathrm{Ag^+} \\to \\mathrm{Zn^{2+}} + 2\\mathrm{Ag}$}
{Sức điện động chuẩn của pin điện hoá $\\mathrm{Zn-Ag}$ bằng $0{,}04\\text{ V}$}
{\\True Trong quá trình pin hoạt động, khối lượng thanh $\\mathrm{Ag}$ tăng dần}
\\loigiai{
\\begin{itemchoice}
\\itemch Vì $E^\\circ_{\\mathrm{Zn^{2+}/Zn}} < E^\\circ_{\\mathrm{Ag^+/Ag}}$ nên $\\mathrm{Zn}$ là anode và $\\mathrm{Ag}$ là cathode.
\\itemch Quá trình oxi hoá $\\mathrm{Zn}$ và khử $\\mathrm{Ag^+}$ cho phương trình $\\mathrm{Zn} + 2\\mathrm{Ag^+} \\to \\mathrm{Zn^{2+}} + 2\\mathrm{Ag}$.
\\itemch $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0{,}80 - (-0{,}76) = 1{,}56\\text{ V}$.
\\itemch Ion $\\mathrm{Ag^+}$ bị khử thành kim loại $\\mathrm{Ag}$ bám lên thanh cathode làm khối lượng thanh $\\mathrm{Ag}$ tăng.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12HH3V1-1]
Xét phân tử tripeptide có công thức cấu tạo kí hiệu là $\\mathrm{Gly-Ala-Val}$ (biết $M_{\\mathrm{Gly}}=75$, $M_{\\mathrm{Ala}}=89$, $M_{\\mathrm{Val}}=117$).
\\choiceTF[t]
{\\True Trong phân tử $\\mathrm{Gly-Ala-Val}$ có chứa $2$ liên kết peptide}
{\\True Dung dịch $\\mathrm{Gly-Ala-Val}$ cho phản ứng màu biuret với $\\mathrm{Cu(OH)_2}$ trong môi trường kiềm tạo dung dịch màu tím}
{Amino acid đầu N của tripeptide này là valine ($\\mathrm{Val}$)}
{\\True Khối lượng mol phân tử của $\\mathrm{Gly-Ala-Val}$ bằng $245\\text{ g/mol}$}
\\loigiai{
\\begin{itemchoice}
\\itemch Tripeptide gồm $3$ mắt xích $\\alpha$-amino acid nối nhau bởi $2$ liên kết peptide ($\\mathrm{-CO-NH-}$).
\\itemch Các peptide từ tripeptide trở lên đều cho phản ứng màu biuret đặc trưng màu tím.
\\itemch Theo quy ước viết từ trái sang phải, đầu N là $\\mathrm{Gly}$ và đầu C là $\\mathrm{Val}$.
\\itemch $M = 75 + 89 + 117 - 2\\cdot 18 = 245\\text{ g/mol}$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12HH8V1-1]
Xét các hợp chất và phức chất của hai kim loại chuyển tiếp dãy thứ nhất là đồng ($\\mathrm{Cu}$, $Z=29$) và sắt ($\\mathrm{Fe}$, $Z=26$).
\\choiceTF[t]
{\\True Dung dịch $\\mathrm{CuSO_4}$ có màu xanh lam do tồn tại phức aqua $[\\mathrm{Cu(H_2O)_6}]^{2+}$}
{Khi nhỏ từ từ dung dịch $\\mathrm{NH_3}$ đến dư vào dung dịch $\\mathrm{CuSO_4}$ thu được kết tủa xanh không tan}
{\\True Trong môi trường $\\mathrm{H_2SO_4}$ loãng, dung dịch $\\mathrm{FeSO_4}$ làm mất màu tím của dung dịch $\\mathrm{KMnO_4}$}
{\\True Cấu hình electron của nguyên tử $\\mathrm{Fe}$ ($Z=26$) là $[\\mathrm{Ar}]3\\mathrm{d}^6 4\\mathrm{s}^2$}
\\loigiai{
\\begin{itemchoice}
\\itemch Trong nước, ion $\\mathrm{Cu^{2+}}$ tạo phức aqua $[\\mathrm{Cu(H_2O)_6}]^{2+}$ có màu xanh lam đặc trưng.
\\itemch Kết tủa $\\mathrm{Cu(OH)_2}$ ban đầu tan khi $\\mathrm{NH_3}$ dư tạo dung dịch phức $[\\mathrm{Cu(NH_3)_4(H_2O)_2}]^{2+}$ màu xanh thẫm.
\\itemch $\\mathrm{Fe^{2+}}$ khử $\\mathrm{MnO_4^-}$ thành $\\mathrm{Mn^{2+}}$ không màu trong môi trường acid.
\\itemch $\\mathrm{Fe}$ có $Z=26$ nên cấu hình electron là $[\\mathrm{Ar}]3\\mathrm{d}^6 4\\mathrm{s}^2$.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[12HH1H1-1]
Có bao nhiêu đồng phân cấu tạo ester ứng với công thức phân tử $\\mathrm{C_4H_8O_2}$?
\\shortans[oly]{4}
\\loigiai{Gồm $4$ ester: $\\mathrm{HCOOCH_2CH_2CH_3}$, $\\mathrm{HCOOCH(CH_3)_2}$, $\\mathrm{CH_3COOC_2H_5}$ và $\\mathrm{C_2H_5COOCH_3}$.}
\\end{ex}
\\begin{ex}%[12HH2V1-1]
Lên men $36\\text{ g}$ glucose tạo thành ethanol với hiệu suất $80\\%$. Khối lượng ethanol thu được bằng bao nhiêu gam (làm tròn kết quả đến chữ số hàng phần mười)?
\\shortans[oly]{14,7}
\\loigiai{$n_{\\text{glucose}} = \\dfrac{36}{180} = 0{,}2\\text{ mol} \\Rightarrow n_{\\mathrm{C_2H_5OH}} = 2 \\cdot 0{,}2 \\cdot 0{,}8 = 0{,}32\\text{ mol} \\Rightarrow m = 0{,}32 \\cdot 46 = 14{,}72 \\approx 14{,}7\\text{ g}$.}
\\end{ex}
\\begin{ex}%[12HH5H1-1]
Biết $E^\\circ_{\\mathrm{Fe^{2+}/Fe}} = -0{,}44\\text{ V}$ và $E^\\circ_{\\mathrm{Cu^{2+}/Cu}} = +0{,}34\\text{ V}$. Sức điện động chuẩn của pin điện hoá $\\mathrm{Fe-Cu}$ bằng bao nhiêu vôn ($\\mathrm{V}$)?
\\shortans[oly]{0,78}
\\loigiai{$E^\\circ_{\\text{pin}} = E^\\circ_{\\mathrm{Cu^{2+}/Cu}} - E^\\circ_{\\mathrm{Fe^{2+}/Fe}} = 0{,}34 - (-0{,}44) = 0{,}78\\text{ V}$.}
\\end{ex}
\\begin{ex}%[12HH5V2-1]
Điện phân dung dịch $\\mathrm{CuSO_4}$ với điện cực trơ bằng dòng điện cường độ $I = 5\\text{ A}$ trong thời gian $1930\\text{ s}$ (cho $F = 96\\,500\\text{ C/mol}$, $M_{\\mathrm{Cu}} = 64$). Khối lượng đồng thu được ở cathode bằng bao nhiêu gam?
\\shortans[oly]{3,2}
\\loigiai{$n_e = \\dfrac{It}{F} = \\dfrac{5\\cdot 1930}{96\\,500} = 0{,}1\\text{ mol} \\Rightarrow n_{\\mathrm{Cu}} = 0{,}05\\text{ mol} \\Rightarrow m_{\\mathrm{Cu}} = 0{,}05 \\cdot 64 = 3{,}2\\text{ g}$.}
\\end{ex}
\\begin{ex}%[12HH3V2-1]
Cho $15{,}0\\text{ g}$ glycine ($\\mathrm{H_2NCH_2COOH}$) tác dụng vừa đủ với dung dịch $\\mathrm{HCl}$. Cô cạn dung dịch sau phản ứng thu được bao nhiêu gam muối khan?
\\shortans[oly]{22,3}
\\loigiai{$n_{\\text{Gly}} = \\dfrac{15{,}0}{75} = 0{,}2\\text{ mol} \\Rightarrow m_{\\text{muối}} = 0{,}2 \\cdot (75 + 36{,}5) = 22{,}3\\text{ g}$.}
\\end{ex}
\\begin{ex}%[12HH8V2-1]
Chuẩn độ $20{,}0\\text{ mL}$ dung dịch $\\mathrm{FeSO_4}$ trong môi trường $\\mathrm{H_2SO_4}$ loãng cần vừa đủ $10{,}0\\text{ mL}$ dung dịch $\\mathrm{KMnO_4}\\ 0{,}02\\text{ M}$. Nồng độ mol/L của dung dịch $\\mathrm{FeSO_4}$ bằng bao nhiêu?
\\shortans[oly]{0,05}
\\loigiai{Từ tỉ lệ $5\\mathrm{Fe^{2+}} : 1\\mathrm{MnO_4^-}$, ta có $n_{\\mathrm{Fe^{2+}}} = 5\\cdot 0{,}01 \\cdot 0{,}02 = 0{,}001\\text{ mol} \\Rightarrow C_M = \\dfrac{0{,}001}{0{,}02} = 0{,}05\\text{ M}$.}
\\end{ex}
`,H=Object.freeze(Object.defineProperty({__proto__:null,default:a},Symbol.toStringTag,{value:"Module"})),$=`%%@phan mc
\\begin{ex}%[9KHTN1N1-1]
\\textit{(Phân môn Vật lí)} Động năng của một vật có khối lượng $m$ đang chuyển động với tốc độ $v$ được xác định bằng công thức
\\choice
{$W_d = mv^2$}
{\\True $W_d = \\dfrac{1}{2}mv^2$}
{$W_d = \\dfrac{1}{2}mv$}
{$W_d = mgh$}
\\loigiai{Động năng của vật được tính theo công thức $W_d = \\dfrac{1}{2}mv^2$.}
\\end{ex}
\\begin{ex}%[9KHTN1N2-1]
\\textit{(Phân môn Vật lí)} Khi tia sáng truyền từ không khí vào nước (chiết suất $n > 1$) với góc tới $i > 0^\\circ$ thì góc khúc xạ $r$ thoả mãn
\\choice
{\\True $r < i$}
{$r > i$}
{$r = i$}
{$r = 90^\\circ$}
\\loigiai{Truyền từ môi trường chiết quang kém (không khí) sang môi trường chiết quang hơn (nước), tia khúc xạ lệch gần pháp tuyến nên $r < i$.}
\\end{ex}
\\begin{ex}%[9KHTN1H3-1]
\\textit{(Phân môn Vật lí)} Hai điện trở $R_1 = 6\\,\\Omega$ và $R_2 = 12\\,\\Omega$ mắc song song với nhau. Điện trở tương đương của đoạn mạch bằng
\\choice
{$18\\,\\Omega$}
{$9\\,\\Omega$}
{\\True $4\\,\\Omega$}
{$3\\,\\Omega$}
\\loigiai{$R_{\\text{tđ}} = \\dfrac{R_1 R_2}{R_1 + R_2} = \\dfrac{6\\cdot 12}{6 + 12} = 4\\,\\Omega$.}
\\end{ex}
\\begin{ex}%[9KHTN1N4-1]
\\textit{(Phân môn Vật lí)} Điều kiện để xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín là
\\choice
{đặt cuộn dây đứng yên gần nam châm cố định}
{\\True số đường sức từ xuyên qua tiết diện cuộn dây biến thiên}
{số đường sức từ xuyên qua cuộn dây luôn không đổi}
{cuộn dây được làm bằng vật liệu cách điện}
\\loigiai{Dòng điện cảm ứng xuất hiện khi số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín tăng hoặc giảm.}
\\end{ex}
\\begin{ex}%[9KHTN2N1-1]
\\textit{(Phân môn Hoá học)} Dãy kim loại nào sau đây được sắp xếp theo chiều mức độ hoạt động hoá học giảm dần?
\\choice
{$\\mathrm{Cu,\\ Fe,\\ Mg,\\ K}$}
{\\True $\\mathrm{K,\\ Mg,\\ Fe,\\ Cu}$}
{$\\mathrm{Fe,\\ K,\\ Mg,\\ Cu}$}
{$\\mathrm{Mg,\\ K,\\ Cu,\\ Fe}$}
\\loigiai{Dãy hoạt động hoá học: $\\mathrm{K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Ag > Au}$.}
\\end{ex}
\\begin{ex}%[9KHTN2N2-1]
\\textit{(Phân môn Hoá học)} Hydrocarbon nào sau đây làm mất màu dung dịch nước bromine ở điều kiện thường?
\\choice
{Methane ($\\mathrm{CH_4}$)}
{Ethane ($\\mathrm{C_2H_6}$)}
{\\True Ethylene ($\\mathrm{C_2H_4}$)}
{Propane ($\\mathrm{C_3H_8}$)}
\\loigiai{Ethylene ($\\mathrm{CH_2=CH_2}$) có liên kết đôi $\\mathrm{C=C}$ nên tham gia phản ứng cộng làm mất màu nước bromine.}
\\end{ex}
\\begin{ex}%[9KHTN2H3-1]
\\textit{(Phân môn Hoá học)} Để phân biệt hai dung dịch không màu là ethylic alcohol ($\\mathrm{C_2H_5OH}$) và acetic acid ($\\mathrm{CH_3COOH}$), có thể dùng thuốc thử nào sau đây?
\\choice
{Nước cất}
{\\True Giấy quỳ tím}
{Dung dịch $\\mathrm{NaCl}$}
{Khí $\\mathrm{O_2}$}
\\loigiai{Acetic acid làm quỳ tím hoá đỏ còn ethylic alcohol không làm đổi màu quỳ tím.}
\\end{ex}
\\begin{ex}%[9KHTN2N4-1]
\\textit{(Phân môn Hoá học)} Polymer tự nhiên nào sau đây là thành phần chính tạo nên thành tế bào thực vật?
\\choice
{Polyethylene (PE)}
{Polypropylene (PP)}
{\\True Cellulose}
{Poly(vinyl chloride)}
\\loigiai{Cellulose là polysaccharide tự nhiên cấu tạo nên thành tế bào thực vật (gỗ, bông, tre).}
\\end{ex}
\\begin{ex}%[9KHTN3N1-1]
\\textit{(Phân môn Sinh học)} Quá trình tổng hợp phân tử RNA dựa trên mạch khuôn của phân tử DNA được gọi là
\\choice
{tái bản DNA}
{\\True phiên mã}
{dịch mã}
{giảm phân}
\\loigiai{Phiên mã là quá trình tổng hợp RNA từ mạch khuôn DNA theo nguyên tắc bổ sung.}
\\end{ex}
\\begin{ex}%[9KHTN3N2-1]
\\textit{(Phân môn Sinh học)} Kết thúc quá trình nguyên phân từ $1$ tế bào mẹ ($2n$) tạo ra
\\choice
{\\True $2$ tế bào con có bộ NST giống hệt tế bào mẹ ($2n$)}
{$4$ tế bào con có bộ NST giảm đi một nửa ($n$)}
{$2$ tế bào con có bộ NST giảm đi một nửa ($n$)}
{$4$ tế bào con có bộ NST giống tế bào mẹ ($2n$)}
\\loigiai{Nguyên phân tạo ra $2$ tế bào con mang bộ NST $2n$ giống nhau và giống tế bào mẹ ban đầu.}
\\end{ex}
\\begin{ex}%[9KHTN3H3-1]
\\textit{(Phân môn Sinh học)} Ở người, cặp nhiễm sắc thể giới tính của nam giới bình thường là
\\choice
{$\\mathrm{XX}$}
{\\True $\\mathrm{XY}$}
{$\\mathrm{XO}$}
{$\\mathrm{XXY}$}
\\loigiai{Nam giới bình thường có cặp NST giới tính $\\mathrm{XY}$, nữ giới có cặp $\\mathrm{XX}$.}
\\end{ex}
\\begin{ex}%[9KHTN3N4-1]
\\textit{(Phân môn Sinh học)} Theo học thuyết tiến hoá của Darwin, động lực chủ yếu thúc đẩy quá trình hình thành các đặc điểm thích nghi và loài mới là
\\choice
{sự biến đổi khí hậu đồng loạt}
{\\True chọn lọc tự nhiên}
{lai giống nhân tạo}
{sự phát sinh tự nhiên không cần di truyền}
\\loigiai{Chọn lọc tự nhiên giữ lại các biến dị có lợi cho sinh vật, dần tích luỹ thành đặc điểm thích nghi và loài mới.}
\\end{ex}
%%@phan tf
\\begin{ex}%[9KHTN1V1-1]
\\textit{(Phân môn Vật lí)} Một bóng đèn ghi $12\\text{ V} - 6\\text{ W}$ được mắc vào nguồn điện có hiệu điện thế không đổi $12\\text{ V}$ và hoạt động liên tục trong $30\\text{ phút}$.
\\choiceTF[t]
{\\True Bóng đèn sáng bình thường với cường độ dòng điện chạy qua là $0{,}5\\text{ A}$}
{\\True Điện trở của dây tóc bóng đèn khi sáng bình thường bằng $24\\,\\Omega$}
{Năng lượng điện mà bóng đèn tiêu thụ trong $30\\text{ phút}$ là $180\\text{ J}$}
{\\True Nếu hiệu điện thế nguồn giảm xuống còn $6\\text{ V}$ (coi điện trở không đổi) thì đèn sáng yếu hơn bình thường}
\\loigiai{
\\begin{itemchoice}
\\itemch $I = \\dfrac{P}{U} = \\dfrac{6}{12} = 0{,}5\\text{ A}$.
\\itemch $R = \\dfrac{U}{I} = \\dfrac{12}{0{,}5} = 24\\,\\Omega$.
\\itemch $W = Pt = 6 \\cdot (30\\cdot 60) = 10\\,800\\text{ J}$.
\\itemch $U < U_{\\text{đm}}$ nên công suất giảm còn $P' = \\dfrac{U'^2}{R} = 1{,}5\\text{ W}$, đèn sáng yếu hơn.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[9KHTN2V1-1]
\\textit{(Phân môn Hoá học)} Cho $6{,}5\\text{ g}$ kẽm ($\\mathrm{Zn}$, $M=65$) tác dụng hoàn toàn với dung dịch hydrochloric acid ($\\mathrm{HCl}$) dư.
\\choiceTF[t]
{\\True Phương trình hoá học của phản ứng là $\\mathrm{Zn} + 2\\mathrm{HCl} \\to \\mathrm{ZnCl_2} + \\mathrm{H_2}\\uparrow$}
{\\True Số mol khí hydrogen ($\\mathrm{H_2}$) thu được sau phản ứng là $0{,}1\\text{ mol}$}
{Dung dịch thu được sau phản ứng có chứa muối $\\mathrm{ZnCl}$}
{\\True Phản ứng trên chứng tỏ kim loại kẽm đứng trước hydrogen trong dãy hoạt động hoá học}
\\loigiai{
\\begin{itemchoice}
\\itemch Phương trình hoá học cân bằng đúng hệ số.
\\itemch $n_{\\mathrm{Zn}} = \\dfrac{6{,}5}{65} = 0{,}1\\text{ mol} \\Rightarrow n_{\\mathrm{H_2}} = 0{,}1\\text{ mol}$.
\\itemch Kẽm có hoá trị II nên công thức muối là $\\mathrm{ZnCl_2}$, không phải $\\mathrm{ZnCl}$.
\\itemch Kim loại đứng trước H đẩy được $\\mathrm{H_2}$ ra khỏi dung dịch acid $\\mathrm{HCl}$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[9KHTN3V1-1]
\\textit{(Phân môn Sinh học)} Ở cây cà chua, allele $A$ quy định quả đỏ trội hoàn toàn so với allele $a$ quy định quả vàng. Cho hai cây cà chua quả đỏ dị hợp ($Aa$) giao phấn với nhau thu được đời con $\\mathrm{F_1}$.
\\choiceTF[t]
{\\True Tỉ lệ kiểu gene ở đời con $\\mathrm{F_1}$ là $1AA : 2Aa : 1aa$}
{\\True Tỉ lệ kiểu hình ở đời con $\\mathrm{F_1}$ là $75\\%$ quả đỏ : $25\\%$ quả vàng}
{Tất cả các cây quả đỏ ở $\\mathrm{F_1}$ đều có kiểu gene thuần chủng $AA$}
{\\True Nếu chọn cây quả vàng ở $\\mathrm{F_1}$ tự thụ phấn thì đời con thu được $100\\%$ cây quả vàng}
\\loigiai{
\\begin{itemchoice}
\\itemch $Aa \\times Aa \\to 1AA : 2Aa : 1aa$.
\\itemch Ba phần mang allele trội ($1AA + 2Aa$) biểu hiện quả đỏ ($75\\%$), một phần $aa$ quả vàng ($25\\%$).
\\itemch Trong các cây quả đỏ ở $\\mathrm{F_1}$ có cả $AA$ và $Aa$.
\\itemch Cây quả vàng có kiểu gene đồng hợp lặn $aa$, tự thụ phấn luôn cho $100\\%\\, aa$ (quả vàng).
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[9KHTN1H1-1]
\\textit{(Vật lí)} Đặt hiệu điện thế $6\\text{ V}$ vào hai đầu một điện trở $R = 12\\,\\Omega$. Cường độ dòng điện chạy qua điện trở bằng bao nhiêu ampe ($\\mathrm{A}$)?
\\shortans[oly]{0,5}
\\loigiai{Theo định luật Ohm: $I = \\dfrac{U}{R} = \\dfrac{6}{12} = 0{,}5\\text{ A}$.}
\\end{ex}
\\begin{ex}%[9KHTN2H1-1]
\\textit{(Hoá học)} Đốt cháy hoàn toàn $0{,}1\\text{ mol}$ khí methane ($\\mathrm{CH_4}$) trong khí oxygen dư. Khối lượng khí $\\mathrm{CO_2}$ thu được bằng bao nhiêu gam?
\\shortans[oly]{4,4}
\\loigiai{$\\mathrm{CH_4 + 2O_2 \\xrightarrow{t^\\circ} CO_2 + 2H_2O}$. Ta có $n_{\\mathrm{CO_2}} = 0{,}1\\text{ mol} \\Rightarrow m_{\\mathrm{CO_2}} = 0{,}1\\cdot 44 = 4{,}4\\text{ g}$.}
\\end{ex}
\\begin{ex}%[9KHTN3H1-1]
\\textit{(Sinh học)} Một đoạn phân tử DNA có $A = 300$ nucleotide và $G = 450$ nucleotide. Tổng số nucleotide của đoạn DNA này bằng bao nhiêu?
\\shortans[oly]{1500}
\\loigiai{Theo nguyên tắc bổ sung, $N = 2(A + G) = 2(300 + 450) = 1500$ nucleotide.}
\\end{ex}
%%@phan tl
\\begin{bt}%[9KHTN1V2-1]
Một vật khối lượng $2\\text{ kg}$ được thả rơi tự do từ độ cao $10\\text{ m}$ so với mặt đất (lấy $g = 10\\text{ m/s}^2$, bỏ qua sức cản không khí). Tính thế năng ban đầu của vật và tốc độ của vật ngay trước khi chạm đất.
\\dapso{$W_t = 200\\text{ J}$; $v = 10\\sqrt{2}\\text{ m/s}$}
\\loigiai{Thế năng ban đầu: $W_t = mgh = 2\\cdot 10\\cdot 10 = 200\\text{ J}$. Bảo toàn cơ năng: $\\dfrac{1}{2}mv^2 = 200 \\Rightarrow v = \\sqrt{200} = 10\\sqrt{2} \\approx 14{,}14\\text{ m/s}$.}
\\end{bt}
\\begin{bt}%[9KHTN2V2-1]
Viết phương trình hoá học của phản ứng ester hoá giữa acetic acid ($\\mathrm{CH_3COOH}$) và ethylic alcohol ($\\mathrm{C_2H_5OH}$) có xúc tác $\\mathrm{H_2SO_4}$ đặc, đun nóng, và nêu tên sản phẩm hữu cơ tạo thành.
\\dapso{Ethyl acetate ($\\mathrm{CH_3COOC_2H_5}$)}
\\loigiai{$\\mathrm{CH_3COOH + C_2H_5OH \\stackrel{\\mathrm{H_2SO_4\\text{ đặc},\\,t^\\circ}}{\\rightleftharpoons} CH_3COOC_2H_5 + H_2O}$. Sản phẩm hữu cơ là ethyl acetate có mùi thơm đặc trưng.}
\\end{bt}
`,N=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),o=`%%@phan mc
\\begin{ex}%[12LS1N1-1]
Một trong những mục tiêu hàng đầu của tổ chức Liên hợp quốc được ghi nhận trong Hiến chương (năm 1945) là
\\choice
{\\True duy trì hoà bình và an ninh quốc tế}
{thống nhất tiền tệ trên toàn thế giới}
{xây dựng một liên minh quân sự toàn cầu}
{xoá bỏ hoàn toàn biên giới giữa các quốc gia}
\\loigiai{Mục tiêu hàng đầu của Liên hợp quốc là duy trì hoà bình, an ninh quốc tế và thúc đẩy hợp tác phát triển giữa các quốc gia.}
\\end{ex}
\\begin{ex}%[12LS1N2-1]
Trật tự thế giới hai cực Ianta (1945--1991) được xác lập gắn liền với vai trò chi phối của hai siêu cường nào sau đây?
\\choice
{Anh và Pháp}
{\\True Liên Xô và Mỹ}
{Đức và Nhật Bản}
{Trung Quốc và Ấn Độ}
\\loigiai{Trật tự hai cực Ianta do Liên Xô và Mỹ đứng đầu hai phe đối lập nhau về ý thức hệ và lợi ích chiến lược.}
\\end{ex}
\\begin{ex}%[12LS2N1-1]
Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập ngày 8/8/1967 tại thủ đô nào sau đây?
\\choice
{Hà Nội (Việt Nam)}
{Gia-các-ta (In-đô-nê-xi-a)}
{\\True Băng Cốc (Thái Lan)}
{Ma-ni-la (Phi-líp-pin)}
\\loigiai{ASEAN được thành lập tại Băng Cốc (Thái Lan) với 5 nước sáng lập: Thái Lan, In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin và Xin-ga-po.}
\\end{ex}
\\begin{ex}%[12LS2H2-1]
Cộng đồng ASEAN chính thức được thành lập vào cuối năm 2015 dựa trên ba trụ cột chính là
\\choice
{Quân sự, Tài chính và Ngoại giao}
{\\True Chính trị -- An ninh, Kinh tế và Văn hoá -- Xã hội}
{Thương mại, Giáo dục và Khoa học -- Công nghệ}
{Nông nghiệp, Công nghiệp và Dịch vụ}
\\loigiai{Ba trụ cột của Cộng đồng ASEAN gồm: Cộng đồng Chính trị -- An ninh (APSC), Cộng đồng Kinh tế (AEC) và Cộng đồng Văn hoá -- Xã hội (ASCC).}
\\end{ex}
\\begin{ex}%[12LS3N1-1]
Sự kiện lịch sử nào ngày 2/9/1945 tại Quảng trường Ba Đình (Hà Nội) đã khai sinh ra nước Việt Nam Dân chủ Cộng hoà?
\\choice
{Thành lập Quân đội nhân dân Việt Nam}
{Mở màn Chiến dịch Việt Bắc thu -- đông}
{\\True Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập}
{Tổ chức Tổng tuyển cử bầu Quốc hội khoá I}
\\loigiai{Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, tuyên bố sự ra đời của nước Việt Nam Dân chủ Cộng hoà.}
\\end{ex}
\\begin{ex}%[12LS3H2-1]
Thắng lợi quân sự nào năm 1954 của quân và dân Việt Nam đã giáng đòn quyết định, làm phá sản hoàn toàn kế hoạch Na-va của thực dân Pháp?
\\choice
{Chiến dịch Việt Bắc (1947)}
{Chiến dịch Biên giới (1950)}
{\\True Chiến dịch Điện Biên Phủ (1954)}
{Chiến dịch Hồ Chí Minh (1975)}
\\loigiai{Chiến thắng Điện Biên Phủ (7/5/1954) đập tan tập đoàn cứ điểm mạnh nhất của Pháp, buộc Pháp kí Hiệp định Giơ-ne-vơ.}
\\end{ex}
\\begin{ex}%[12LS3H3-1]
Phong trào Đồng khởi (1959--1960) ở miền Nam Việt Nam đã tạo ra bước ngoặt căn bản nào cho cách mạng miền Nam?
\\choice
{\\True Chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công}
{Buộc Mỹ phải chấm dứt hoàn toàn chiến tranh phá hoại miền Bắc}
{Giải phóng hoàn toàn miền Nam, thống nhất đất nước}
{Thiết lập ngay lập tức chính quyền cách mạng trên toàn Đông Dương}
\\loigiai{Phong trào Đồng khởi giáng đòn nặng vào chính sách thực dân mới của Mỹ, chuyển cách mạng miền Nam sang thế tiến công và dẫn tới sự ra đời của Mặt trận Dân tộc giải phóng miền Nam Việt Nam.}
\\end{ex}
\\begin{ex}%[12LS3H4-1]
Chiến dịch nào đã kết thúc thắng lợi cuộc Tổng tiến công và nổi dậy mùa Xuân năm 1975, giải phóng hoàn toàn miền Nam?
\\choice
{Chiến dịch Tây Nguyên}
{Chiến dịch Huế -- Đà Nẵng}
{\\True Chiến dịch Hồ Chí Minh}
{Chiến dịch Đường 14 -- Phước Long}
\\loigiai{Chiến dịch Hồ Chí Minh toàn thắng ngày 30/4/1975 đã kết thúc thắng lợi cuộc kháng chiến chống Mỹ, cứu nước.}
\\end{ex}
\\begin{ex}%[12LS4N1-1]
Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12/1986) đã đề ra đường lối nào sau đây?
\\choice
{\\True Đường lối Đổi mới toàn diện đất nước}
{Đường lối kháng chiến toàn dân, toàn diện}
{Đường lối cải cách ruộng đất ở miền Bắc}
{Đường lối gia nhập Tổ chức Thương mại Thế giới}
\\loigiai{Đại hội VI (12/1986) khởi xướng công cuộc Đổi mới toàn diện, trọng tâm là đổi mới kinh tế.}
\\end{ex}
\\begin{ex}%[12LS4H2-1]
Một trong những thành tựu nổi bật về kinh tế của Việt Nam sau gần bốn thập kỉ thực hiện đường lối Đổi mới là
\\choice
{duy trì cơ chế kế hoạch hoá tập trung bao cấp}
{\\True chuyển sang nền kinh tế thị trường định hướng xã hội chủ nghĩa, tốc độ tăng trưởng cao và ổn định}
{chỉ phát triển nông nghiệp tự cung tự cấp}
{đóng cửa thị trường nội địa để hạn chế giao thương quốc tế}
\\loigiai{Đổi mới giúp Việt Nam chuyển từ cơ chế bao cấp sang kinh tế thị trường định hướng XHCN, thoát khỏi khủng hoảng và trở thành nền kinh tế năng động.}
\\end{ex}
\\begin{ex}%[12LS5N1-1]
Ngày 28/7/1995 đánh dấu sự kiện đối ngoại quan trọng nào của Việt Nam trong tiến trình hội nhập khu vực?
\\choice
{Gia nhập Liên hợp quốc}
{\\True Chính thức trở thành thành viên thứ 7 của ASEAN}
{Gia nhập Tổ chức Thương mại Thế giới (WTO)}
{Đăng cai Hội nghị cấp cao APEC lần đầu tiên}
\\loigiai{Ngày 28/7/1995, Việt Nam chính thức gia nhập ASEAN, mở ra giai đoạn hội nhập sâu rộng vào khu vực Đông Nam Á.}
\\end{ex}
\\begin{ex}%[12LS6N1-1]
Tháng 7/1920, Nguyễn Ái Quốc đọc \\textit{Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa} của V.I. Lê-nin và từ đó tìm thấy
\\choice
{phương pháp cải lương để xin thực dân trao trả độc lập}
{\\True con đường cứu nước giải phóng dân tộc theo khuynh hướng cách mạng vô sản}
{mô hình xây dựng chế độ quân chủ lập hiến ở thuộc địa}
{liên minh quân sự với các nước tư bản phương Tây}
\\loigiai{Luận cương của Lê-nin đã giúp Nguyễn Ái Quốc khẳng định con đường cứu nước đúng đắn: cách mạng vô sản, kết hợp độc lập dân tộc với chủ nghĩa xã hội.}
\\end{ex}
%%@phan tf
\\begin{ex}%[12LS1V1-1]
Đọc đoạn tư liệu sau đây:
\\begin{quote}
\\textit{\`\`Từ đầu thập niên 1990, sau khi Liên Xô tan rã và Trật tự hai cực Ianta sụp đổ, cục diện thế giới từng bước chuyển dịch theo xu thế đa cực, nhiều trung tâm. Hoà bình, hợp tác và phát triển trở thành xu thế chủ đạo; các quốc gia điều chỉnh chiến lược lấy phát triển kinh tế làm trọng điểm, song cạnh tranh chiến lược giữa các nước lớn vẫn diễn ra phức tạp.''}
\\end{quote}
\\choiceTF[t]
{\\True Sự sụp đổ của Liên Xô (1991) đánh dấu sự chấm dứt hoàn toàn của Trật tự hai cực Ianta}
{\\True Sau Chiến tranh lạnh, các quốc gia đều coi phát triển kinh tế là nền tảng để xây dựng sức mạnh tổng hợp}
{Trong xu thế đa cực, mọi xung đột khu vực và cạnh tranh giữa các nước lớn đã hoàn toàn chấm dứt}
{\\True Xu thế hoà bình, hợp tác và phát triển tạo cơ hội thuận lợi để Việt Nam đẩy mạnh hội nhập quốc tế}
\\loigiai{
\\begin{itemchoice}
\\itemch Trật tự hai cực Ianta chấm dứt khi Liên Xô tan rã năm 1991.
\\itemch Kinh tế trở thành trọng điểm trong chiến lược phát triển sức mạnh tổng hợp quốc gia.
\\itemch Tư liệu nêu rõ cạnh tranh chiến lược giữa các nước lớn vẫn diễn ra phức tạp, xung đột cục bộ vẫn tồn tại.
\\itemch Bối cảnh hoà bình và hội nhập là điều kiện thuận lợi để Việt Nam mở rộng quan hệ đa phương.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12LS3V1-1]
Đọc đoạn tư liệu sau đây:
\\begin{quote}
\\textit{\`\`Cách mạng tháng Tám năm 1945 thắng lợi nhanh chóng, ít đổ máu trong vòng nửa tháng (từ 14 đến 28/8/1945) là kết quả của quá trình chuẩn bị chu đáo suốt 15 năm dưới sự lãnh đạo của Đảng và Mặt trận Việt Minh, kết hợp chớp đúng thời cơ lịch sử khi phát xít Nhật đầu hàng Đồng minh.''}
\\end{quote}
\\choiceTF[t]
{\\True Phát xít Nhật đầu hàng Đồng minh (tháng 8/1945) là điều kiện khách quan tạo thời cơ thuận lợi cho Tổng khởi nghĩa}
{\\True Thắng lợi của Cách mạng tháng Tám mang tính chất của một cuộc cách mạng giải phóng dân tộc điển hình}
{Cách mạng tháng Tám thành công hoàn toàn nhờ yếu tố may mắn từ bên ngoài, không có sự chuẩn bị lực lượng trong nước}
{\\True Bài học lớn rút ra từ Cách mạng tháng Tám là sự kết hợp giữa xây dựng lực lượng chủ động và nghệ thuật chớp thời cơ}
\\loigiai{
\\begin{itemchoice}
\\itemch Nhật đầu hàng làm kẻ thù trực tiếp hoang mang, tạo thời cơ \`\`ngàn năm có một''.
\\itemch Cách mạng đánh đổ ách phát xít, thực dân và phong kiến, giành độc lập dân tộc.
\\itemch Nhân tố quyết định là sự lãnh đạo của Đảng và quá trình chuẩn bị lực lượng suốt 15 năm.
\\itemch Chuẩn bị chu đáo lực lượng và phát động khởi nghĩa đúng thời điểm là bài học kinh nghiệm sâu sắc.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12LS4V1-1]
Đọc đoạn tư liệu sau đây:
\\begin{quote}
\\textit{\`\`Đổi mới kinh tế ở Việt Nam từ năm 1986 được tiến hành từng bước vững chắc: xoá bỏ cơ chế tập trung quan liêu bao cấp, phát triển kinh tế hàng hoá nhiều thành phần vận hành theo cơ chế thị trường có sự quản lí của Nhà nước, mở rộng quan hệ kinh tế đối ngoại, thu hút đầu tư trực tiếp nước ngoài (FDI).''}
\\end{quote}
\\choiceTF[t]
{\\True Xoá bỏ cơ chế tập trung bao cấp là nội dung cốt lõi trong đổi mới tư duy kinh tế từ năm 1986}
{\\True Trong nền kinh tế nhiều thành phần, kinh tế tư nhân và khu vực có vốn đầu tư nước ngoài được thừa nhận phát triển}
{Công cuộc Đổi mới của Việt Nam chỉ thực hiện trên lĩnh vực kinh tế, không tiến hành đổi mới hệ thống chính trị và đối ngoại}
{\\True Việc thu hút vốn đầu tư nước ngoài góp phần thúc đẩy chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hoá, hiện đại hoá}
\\loigiai{
\\begin{itemchoice}
\\itemch Tư liệu khẳng định rõ trọng tâm đổi mới kinh tế là xoá bỏ cơ chế tập trung bao cấp.
\\itemch Phát triển kinh tế nhiều thành phần cho phép các khu vực tư nhân, FDI cùng tham gia sản xuất, kinh doanh.
\\itemch Đổi mới là toàn diện cả kinh tế, chính trị, văn hoá -- xã hội và đối ngoại, trong đó trọng tâm là kinh tế.
\\itemch Nguồn vốn FDI mang lại công nghệ, việc làm và thúc đẩy công nghiệp hoá, hiện đại hoá.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12LS5V1-1]
Đọc đoạn tư liệu sau đây:
\\begin{quote}
\\textit{\`\`Thực hiện đường lối đối ngoại độc lập, tự chủ, hoà bình, hữu nghị, hợp tác và phát triển, đa phương hoá, đa dạng hoá quan hệ quốc tế, đến nay Việt Nam đã thiết lập quan hệ ngoại giao với hơn 190 quốc gia và vùng lãnh thổ, có mạng lưới đối tác chiến lược và đối tác chiến lược toàn diện với tất cả các nước uỷ viên thường trực Hội đồng Bảo an Liên hợp quốc.''}
\\end{quote}
\\choiceTF[t]
{\\True Đường lối đối ngoại của Việt Nam hiện nay nhất quán nguyên tắc độc lập, tự chủ và đa phương hoá, đa dạng hoá}
{\\True Việt Nam đã trở thành bạn, đối tác tin cậy và thành viên có trách nhiệm của cộng đồng quốc tế}
{Đa phương hoá quan hệ đối ngoại nghĩa là Việt Nam tham gia các liên minh quân sự để đối phó với nước khác}
{\\True Mạng lưới đối tác chiến lược rộng mở giúp nâng cao vị thế quốc tế và phục vụ thiết thực cho phát triển kinh tế -- xã hội}
\\loigiai{
\\begin{itemchoice}
\\itemch Đây là phương châm xuyên suốt đường lối đối ngoại thời kì Đổi mới và hội nhập.
\\itemch Quan hệ ngoại giao với hơn 190 quốc gia và đóng góp tại Liên hợp quốc khẳng định uy tín của Việt Nam.
\\itemch Việt Nam kiên trì chính sách quốc phòng \`\`bốn không'', không tham gia liên minh quân sự.
\\itemch Hợp tác chiến lược mở rộng thị trường, chuyển giao khoa học -- công nghệ và giữ vững môi trường hoà bình.
\\end{itemchoice}}
\\end{ex}
`,A=Object.freeze(Object.defineProperty({__proto__:null,default:o},Symbol.toStringTag,{value:"Module"})),r=`%%@phan mc
\\begin{ex}%[9LSDL1N1-1]
\\textit{(Phân môn Lịch sử)} Cách mạng tháng Mười Nga năm 1917 thắng lợi đã dẫn tới sự ra đời của
\\choice
{\\True Nhà nước Xô viết -- nhà nước xã hội chủ nghĩa đầu tiên trên thế giới}
{Liên minh châu Âu (EU)}
{Hội Quốc liên}
{Khối thịnh vượng chung Anh}
\\loigiai{Cách mạng tháng Mười Nga năm 1917 do V.I. Lê-nin lãnh đạo đã thiết lập nhà nước công -- nông đầu tiên trên thế giới.}
\\end{ex}
\\begin{ex}%[9LSDL1N2-1]
\\textit{(Phân môn Lịch sử)} Đảng Cộng sản Việt Nam được thành lập vào đầu năm 1930 tại hội nghị hợp nhất do lãnh tụ nào chủ trì?
\\choice
{Phan Bội Châu}
{Phan Châu Trinh}
{\\True Nguyễn Ái Quốc}
{Hoàng Hoa Thám}
\\loigiai{Đầu năm 1930, Nguyễn Ái Quốc chủ trì hội nghị hợp nhất các tổ chức cộng sản tại Cửu Long (Hương Cảng, Trung Quốc), thành lập Đảng Cộng sản Việt Nam.}
\\end{ex}
\\begin{ex}%[9LSDL1H3-1]
\\textit{(Phân môn Lịch sử)} Chiến tranh thế giới thứ hai (1939--1945) kết thúc với sự thất bại hoàn toàn của khối phát xít nào sau đây?
\\choice
{Anh -- Pháp -- Mỹ}
{\\True Đức -- I-ta-li-a -- Nhật Bản}
{Liên Xô -- Mỹ -- Anh}
{Tây Ban Nha -- Bồ Đào Nha -- Hà Lan}
\\loigiai{Khối phát xít Đức -- I-ta-li-a -- Nhật Bản bị đánh bại hoàn toàn bởi phe Đồng minh vào năm 1945.}
\\end{ex}
\\begin{ex}%[9LSDL1H4-1]
\\textit{(Phân môn Lịch sử)} Đường lối kháng chiến chống thực dân Pháp (1946--1954) của nhân dân Việt Nam là
\\choice
{\\True toàn dân, toàn diện, trường kì, tự lực cánh sinh và tranh thủ sự ủng hộ của quốc tế}
{chỉ đánh nhanh thắng nhanh bằng quân chính quy}
{chỉ đấu tranh ngoại giao, không đấu tranh vũ trang}
{dựa hoàn toàn vào viện trợ bên ngoài}
\\loigiai{Đường lối kháng chiến toàn dân, toàn diện, lâu dài, tự lực cánh sinh là nhân tố đưa kháng chiến chống Pháp tới thắng lợi.}
\\end{ex}
\\begin{ex}%[9LSDL1N5-1]
\\textit{(Phân môn Lịch sử)} Hiệp định Pa-ri về chấm dứt chiến tranh, lập lại hoà bình ở Việt Nam được kí kết vào ngày tháng năm nào?
\\choice
{21/7/1954}
{\\True 27/1/1973}
{30/4/1975}
{2/9/1945}
\\loigiai{Hiệp định Pa-ri kí ngày 27/1/1973 buộc Mỹ phải rút hết quân viễn chinh ra khỏi miền Nam Việt Nam.}
\\end{ex}
\\begin{ex}%[9LSDL1N6-1]
\\textit{(Phân môn Lịch sử)} Cuộc cách mạng khoa học -- kĩ thuật hiện đại từ nửa sau thế kỉ XX khởi nguồn đầu tiên từ quốc gia nào?
\\choice
{\\True Mỹ}
{Ấn Độ}
{Ai Cập}
{Bra-xin}
\\loigiai{Mỹ là nước khởi đầu cuộc cách mạng khoa học -- kĩ thuật hiện đại với hàng loạt phát minh về máy tính, năng lượng nguyên tử, chinh phục vũ trụ.}
\\end{ex}
\\begin{ex}%[9LSDL2N1-1]
\\textit{(Phân môn Địa lí)} Nước ta có bao nhiêu dân tộc cùng sinh sống đoàn kết trên lãnh thổ?
\\choice
{$45$ dân tộc}
{\\True $54$ dân tộc}
{$63$ dân tộc}
{$36$ dân tộc}
\\loigiai{Cộng đồng các dân tộc Việt Nam gồm $54$ dân tộc anh em, trong đó dân tộc Kinh chiếm khoảng $85\\%$ dân số.}
\\end{ex}
\\begin{ex}%[9LSDL2N2-1]
\\textit{(Phân môn Địa lí)} Loại cây lương thực chính chiếm diện tích gieo trồng lớn nhất ở nước ta là
\\choice
{ngô}
{\\True lúa}
{khoai lang}
{sắn}
\\loigiai{Lúa là cây lương thực truyền thống và quan trọng nhất, bảo đảm an ninh lương thực và xuất khẩu gạo.}
\\end{ex}
\\begin{ex}%[9LSDL2H3-1]
\\textit{(Phân môn Địa lí)} Nguồn tài nguyên khoáng sản có trữ lượng lớn nhất ở vùng Trung du và miền núi Bắc Bộ là
\\choice
{dầu mỏ và khí tự nhiên}
{\\True than đá và khoáng sản kim loại}
{bô-xít trữ lượng lớn nhất cả nước}
{cát thuỷ tinh ven biển}
\\loigiai{Quảng Ninh có bể than lớn nhất cả nước; các tỉnh miền núi phía Bắc còn giàu sắt, đồng, apatit, chì -- kẽm.}
\\end{ex}
\\begin{ex}%[9LSDL2N4-1]
\\textit{(Phân môn Địa lí)} Đồng bằng sông Hồng có mật độ dân số
\\choice
{thấp nhất cả nước}
{\\True cao nhất cả nước}
{thấp hơn vùng Tây Nguyên}
{bằng mức trung bình thế giới}
\\loigiai{Đồng bằng sông Hồng là cái nôi văn minh lúa nước lâu đời, kinh tế phát triển nên có mật độ dân số cao nhất cả nước.}
\\end{ex}
\\begin{ex}%[9LSDL2H5-1]
\\textit{(Phân môn Địa lí)} Hai trung tâm kinh tế -- thương mại lớn nhất của nước ta hiện nay là
\\choice
{Đà Nẵng và Cần Thơ}
{\\True Hà Nội và TP. Hồ Chí Minh}
{Hải Phòng và Huế}
{Nha Trang và Quy Nhơn}
\\loigiai{Hà Nội và TP. Hồ Chí Minh là hai cực tăng trưởng, trung tâm dịch vụ, thương mại và tài chính hàng đầu cả nước.}
\\end{ex}
\\begin{ex}%[9LSDL2N6-1]
\\textit{(Phân môn Địa lí)} Hai quần đảo xa bờ lớn có vị trí chiến lược đặc biệt quan trọng thuộc chủ quyền của Việt Nam trên Biển Đông là
\\choice
{Phú Quốc và Côn Đảo}
{\\True Hoàng Sa và Trường Sa}
{Cát Bà và Bạch Long Vĩ}
{Lý Sơn và Phú Quý}
\\loigiai{Quần đảo Hoàng Sa (TP. Đà Nẵng) và quần đảo Trường Sa (tỉnh Khánh Hoà) là bộ phận lãnh thổ thiêng liêng của Việt Nam.}
\\end{ex}
%%@phan tf
\\begin{ex}%[9LSDL1V1-1]
\\textit{(Phân môn Lịch sử)} Đọc đoạn tư liệu sau: \\textit{\`\`Chiến thắng lịch sử Điện Biên Phủ ngày 7/5/1954 đã kết thúc vẻ vang chín năm kháng chiến trường kì chống thực dân Pháp, cổ vũ mạnh mẽ phong trào giải phóng dân tộc của các nước thuộc địa ở châu Á, châu Phi và Mĩ La-tinh.''}
\\choiceTF[t]
{\\True Chiến thắng Điện Biên Phủ tạo cơ sở quyết định dẫn tới việc kí kết Hiệp định Giơ-ne-vơ năm 1954}
{\\True Sau năm 1954, miền Bắc Việt Nam được hoàn toàn giải phóng và bước vào thời kì quá độ lên chủ nghĩa xã hội}
{Chiến thắng Điện Biên Phủ chỉ có ý nghĩa trong phạm vi Việt Nam, không tác động tới thế giới}
{\\True Thắng lợi này là kết quả của sức mạnh đại đoàn kết toàn dân và nghệ thuật quân sự sáng tạo của Việt Nam}
\\loigiai{
\\begin{itemchoice}
\\itemch Ngay sau thất bại tại Điện Biên Phủ, Pháp phải ngồi vào bàn đàm phán và kí Hiệp định Giơ-ne-vơ (21/7/1954).
\\itemch Miền Bắc hoàn toàn giải phóng, trở thành hậu phương lớn cho công cuộc đấu tranh thống nhất nước nhà.
\\itemch Điện Biên Phủ \`\`lừng lẫy năm châu, chấn động địa cầu'', mở đầu sự sụp đổ của chủ nghĩa thực dân cũ trên thế giới.
\\itemch Toàn dân chi viện tiền tuyến kết hợp phương châm \`\`đánh chắc, tiến chắc'' tạo nên chiến thắng vĩ đại.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[9LSDL2V1-1]
\\textit{(Phân môn Địa lí)} Cho thông tin về vùng Đông Nam Bộ: diện tích tự nhiên chiếm khoảng $7{,}1\\%$ cả nước nhưng đóng góp hơn $30\\%$ GDP quốc gia, dẫn đầu về công nghiệp công nghệ cao, cảng biển và dịch vụ tài chính -- ngân hàng; tuy nhiên vùng đang đối mặt với áp lực giao thông, nhà ở và ô nhiễm môi trường đô thị.
\\choiceTF[t]
{\\True Đông Nam Bộ là vùng kinh tế phát triển năng động nhất, đóng góp lớn nhất vào GDP cả nước}
{\\True Hệ thống cảng biển nước sâu và sân bay quốc tế là lợi thế quan trọng thúc đẩy kinh tế vùng}
{Đông Nam Bộ là vùng có diện tích tự nhiên lớn nhất trong các vùng kinh tế của Việt Nam}
{\\True Phát triển giao thông công cộng, đô thị xanh và công nghiệp sạch là định hướng bền vững của vùng}
\\loigiai{
\\begin{itemchoice}
\\itemch Đóng góp trên $30\\%$ GDP cả nước khẳng định vị thế đầu tàu kinh tế của Đông Nam Bộ.
\\itemch Hạ tầng logistics hàng không và hàng hải giúp vùng kết nối sâu rộng với thị trường quốc tế.
\\itemch Diện tích vùng chỉ chiếm $7{,}1\\%$ cả nước, thuộc nhóm vùng có diện tích nhỏ.
\\itemch Giải quyết ùn tắc, bảo vệ môi trường là yêu cầu cấp thiết để Đông Nam Bộ phát triển bền vững.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[9LSDL2H1-1]
\\textit{(Địa lí)} Một tỉnh có dân số là $1{,}8\\text{ triệu người}$ và diện tích tự nhiên là $1500\\text{ km}^2$. Mật độ dân số của tỉnh đó bằng bao nhiêu $\\text{người/km}^2$?
\\shortans[oly]{1200}
\\loigiai{Mật độ dân số $= \\dfrac{1\\,800\\,000}{1500} = 1200\\text{ người/km}^2$.}
\\end{ex}
\\begin{ex}%[9LSDL2H2-1]
\\textit{(Địa lí)} Tại một trạm khí tượng, nhiệt độ trung bình tháng cao nhất là $28{,}5^\\circ\\text{C}$ và tháng thấp nhất là $17{,}3^\\circ\\text{C}$. Biên độ nhiệt độ trung bình năm tại trạm là bao nhiêu độ C?
\\shortans[oly]{11,2}
\\loigiai{Biên độ nhiệt năm $= 28{,}5 - 17{,}3 = 11{,}2^\\circ\\text{C}$.}
\\end{ex}
%%@phan tl
\\begin{bt}%[9LSDL1V2-1]
\\textit{(Lịch sử)} Trình bày ngắn gọn ý nghĩa lịch sử của sự kiện thành lập Đảng Cộng sản Việt Nam (đầu năm 1930).
\\dapso{Chấm dứt khủng hoảng đường lối cứu nước, mở ra bước ngoặt lịch sử}
\\loigiai{Đảng Cộng sản Việt Nam ra đời chấm dứt thời kì khủng hoảng về đường lối và giai cấp lãnh đạo; đưa cách mạng Việt Nam trở thành một bộ phận khăng khít của cách mạng thế giới; là nhân tố hàng đầu quyết định mọi thắng lợi của cách mạng Việt Nam.}
\\end{bt}
\\begin{bt}%[9LSDL2V2-1]
\\textit{(Địa lí)} Nêu những thế mạnh nổi bật về tự nhiên giúp Đồng bằng sông Cửu Long trở thành vùng sản xuất lương thực và thuỷ sản lớn nhất cả nước.
\\dapso{Đất phù sa màu mỡ, khí hậu nóng ẩm, mạng lưới sông ngòi kênh rạch dày đặc}
\\loigiai{Địa hình bằng phẳng, diện tích đất phù sa ngọt rộng lớn; khí hậu cận xích đạo nóng ẩm quanh năm ít bão lớn; hệ thống sông Tiền, sông Hậu và kênh rạch dày đặc cùng bờ biển dài nhiều bãi triều, rừng ngập mặn thuận lợi cho lúa gạo, cây ăn quả và nuôi trồng thuỷ sản.}
\\end{bt}
`,q=Object.freeze(Object.defineProperty({__proto__:null,default:r},Symbol.toStringTag,{value:"Module"})),u=`%%@chuong 0D1 | Mệnh đề và tập hợp
\\begin{sangdinhnghia}[Mệnh đề]
Mệnh đề là câu khẳng định hoặc đúng hoặc sai.
\\end{sangdinhnghia}
\\begin{sangghinho}
Phủ định của \`\`$\\forall x, P(x)$'' là \`\`$\\exists x, \\overline{P(x)}$''.
\\end{sangghinho}
%%@vidu
\\begin{vd}
Liệt kê các tập con của $\\{1;2\\}$.
\\loigiai{$\\varnothing$, $\\{1\\}$, $\\{2\\}$, $\\{1;2\\}$.}
\\end{vd}
%%@chuong 0D2 | Bất phương trình bậc nhất hai ẩn
\\begin{sangphuongphap}[Biểu diễn miền nghiệm]
Vẽ đường thẳng $ax+by=c$, thử một điểm không nằm trên đường để chọn nửa mặt phẳng.
\\end{sangphuongphap}
%%@vidu
\\begin{vd}
Điểm $(1;1)$ có thuộc miền nghiệm của $2x+y<4$ không?
\\loigiai{Có, vì $3<4$.}
\\end{vd}
%%@chuong 0D3 | Hàm số bậc hai
\\begin{sangghinho}[Parabol]
Đỉnh $I\\left(-\\dfrac{b}{2a};-\\dfrac{\\Delta}{4a}\\right)$, trục đối xứng $x=-\\dfrac{b}{2a}$.
\\end{sangghinho}
%%@vidu
\\begin{vd}
Tìm đỉnh của $y=x^2-6x+5$.
\\loigiai{$I(3;-4)$.}
\\end{vd}
%%@chuong 0H4 | Hệ thức lượng trong tam giác
\\begin{sangdinhli}[Định lí côsin và sin]
$a^2=b^2+c^2-2bc\\cos A$;\\quad $\\dfrac{a}{\\sin A}=2R$.
\\end{sangdinhli}
%%@vidu
\\begin{vd}
Tam giác có $a=6$, $\\widehat A=30^\\circ$. Tính $R$.
\\loigiai{$R=\\dfrac{a}{2\\sin A}=6$.}
\\end{vd}
%%@chuong 0H5 | Vectơ
\\begin{sangghinho}
Quy tắc ba điểm: $\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.
\\end{sangghinho}
%%@vidu
\\begin{vd}
Rút gọn $\\overrightarrow{AB}-\\overrightarrow{CB}$.
\\loigiai{$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.}
\\end{vd}
`,f=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`%%@chuong 1D1 | Hàm số lượng giác và phương trình lượng giác
\\begin{sangghinho}[Phương trình cơ bản]
$\\sin x=\\sin\\alpha\\Leftrightarrow x=\\alpha+k2\\pi$ hoặc $x=\\pi-\\alpha+k2\\pi$;\\quad $\\cos x=\\cos\\alpha\\Leftrightarrow x=\\pm\\alpha+k2\\pi$.
\\end{sangghinho}
%%@vidu
\\begin{vd}
Giải phương trình $\\sin x=\\dfrac{\\sqrt3}{2}$.
\\loigiai{$x=\\dfrac{\\pi}{3}+k2\\pi$ hoặc $x=\\dfrac{2\\pi}{3}+k2\\pi$.}
\\end{vd}
%%@chuong 1D2 | Cấp số cộng và cấp số nhân
\\begin{sangdinhnghia}[Cấp số cộng]
$u_{n+1}=u_n+d$; số hạng tổng quát $u_n=u_1+(n-1)d$; $S_n=\\dfrac{n(u_1+u_n)}{2}$.
\\end{sangdinhnghia}
\\begin{sangdinhnghia}[Cấp số nhân]
$u_{n+1}=u_n\\cdot q$; $u_n=u_1q^{n-1}$; $S_n=u_1\\dfrac{1-q^n}{1-q}$ với $q\\ne1$.
\\end{sangdinhnghia}
%%@vidu
\\begin{vd}
Tìm $u_{15}$ của cấp số cộng có $u_1=1$, $d=4$.
\\loigiai{$u_{15}=1+14\\cdot4=57$.}
\\end{vd}
%%@chuong 1D3 | Giới hạn
\\begin{sangphuongphap}[Khử dạng $\\dfrac00$]
Phân tích thành nhân tử hoặc nhân với biểu thức liên hợp.
\\end{sangphuongphap}
%%@vidu
\\begin{vd}
Tính $\\lim\\limits_{x\\to2}\\dfrac{x^2-4}{x-2}$.
\\loigiai{Giới hạn bằng $\\lim\\limits_{x\\to2}(x+2)=4$.}
\\end{vd}
%%@chuong 1H4 | Quan hệ song song
\\begin{sangdinhli}
Đường thẳng không nằm trong $(P)$ và song song với một đường thẳng trong $(P)$ thì song song với $(P)$.
\\end{sangdinhli}
%%@vidu
\\begin{vd}
Cho tứ diện $ABCD$, $M,N$ là trung điểm $AB$, $AC$. Chứng minh $MN\\parallel(BCD)$.
\\loigiai{$MN\\parallel BC\\subset(BCD)$ và $MN\\not\\subset(BCD)$.}
\\end{vd}
%%@chuong 1D5 | Mẫu số liệu ghép nhóm
\\begin{sangdinhnghia}[Giá trị đại diện]
Giá trị đại diện của nhóm $[a;b)$ là $\\dfrac{a+b}{2}$.
\\end{sangdinhnghia}
%%@vidu
\\begin{vd}
Tìm giá trị đại diện của nhóm $[40;50)$.
\\loigiai{Bằng $45$.}
\\end{vd}
`,B=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),l=`%%@chuong 2D1 | Ứng dụng đạo hàm
\\begin{sangdinhli}[Tính đơn điệu]
Cho $f$ có đạo hàm trên khoảng $K$. Nếu $f'(x)>0$ với mọi $x\\in K$ thì $f$ đồng biến trên $K$; nếu $f'(x)<0$ thì $f$ nghịch biến trên $K$.
\\end{sangdinhli}
\\begin{sangphuongphap}[Tìm cực trị]
Tìm tập xác định, tính $f'(x)$, tìm các điểm $f'(x)=0$ hoặc không xác định, lập bảng biến thiên và kết luận.
\\end{sangphuongphap}
%%@vidu
\\begin{vd}
Xét tính đơn điệu và tìm cực trị của hàm số $y=x^3-3x$.
\\loigiai{
$y'=3x^2-3=0\\Leftrightarrow x=\\pm1$.
\\begin{center}
\\begin{tikzpicture}
\\tkzTabInit[lgt=1.2,espcl=2.4]{$x$/0.7,$y'$/0.7,$y$/1.8}{$-\\infty$,$-1$,$1$,$+\\infty$}
\\tkzTabLine{,+,z,-,z,+,}
\\tkzTabVar{-/$-\\infty$,+/$2$,-/$-2$,+/$+\\infty$}
\\end{tikzpicture}
\\end{center}
Hàm số đạt cực đại tại $x=-1$, cực tiểu tại $x=1$.}
\\end{vd}
%%@chuong 2D4 | Nguyên hàm và tích phân
\\begin{sangghinho}[Công thức cần nhớ]
$\\displaystyle\\int x^\\alpha\\,\\mathrm{d}x=\\dfrac{x^{\\alpha+1}}{\\alpha+1}+C\\ (\\alpha\\ne-1)$,\\quad $\\displaystyle\\int\\dfrac{\\mathrm{d}x}{x}=\\ln|x|+C$,\\quad $\\displaystyle\\int \\mathrm{e}^x\\,\\mathrm{d}x=\\mathrm{e}^x+C$.
\\end{sangghinho}
\\begin{sangdinhnghia}[Tích phân]
$\\displaystyle\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)$ với $F$ là một nguyên hàm của $f$ trên $[a;b]$.
\\end{sangdinhnghia}
%%@vidu
\\begin{vd}
Tính $I=\\displaystyle\\int_1^2\\left(2x+\\dfrac1x\\right)\\mathrm{d}x$.
\\loigiai{$I=\\left(x^2+\\ln x\\right)\\Big|_1^2=3+\\ln2$.}
\\end{vd}
%%@chuong 2H5 | Phương pháp toạ độ trong không gian
\\begin{sangdinhnghia}[Phương trình mặt phẳng]
Mặt phẳng qua $M(x_0;y_0;z_0)$ có vectơ pháp tuyến $(A;B;C)$: $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$.
\\end{sangdinhnghia}
\\begin{sangchuy}
Khoảng cách từ $M$ đến $(P)\\colon Ax+By+Cz+D=0$ là $\\dfrac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$.
\\end{sangchuy}
%%@vidu
\\begin{vd}
Viết phương trình mặt phẳng qua $M(1;0;2)$, có vectơ pháp tuyến $(2;-1;1)$.
\\loigiai{$2(x-1)-y+(z-2)=0\\Leftrightarrow 2x-y+z-4=0$.}
\\end{vd}
%%@chuong 2D6 | Xác suất có điều kiện
\\begin{sangdinhli}[Công thức Bayes]
$\\mathrm{P}(B\\mid A)=\\dfrac{\\mathrm{P}(B)\\,\\mathrm{P}(A\\mid B)}{\\mathrm{P}(A)}$.
\\end{sangdinhli}
%%@vidu
\\begin{vd}
Biết $\\mathrm{P}(B)=0{,}4$, $\\mathrm{P}(A\\mid B)=0{,}5$, $\\mathrm{P}(A)=0{,}38$. Tính $\\mathrm{P}(B\\mid A)$.
\\loigiai{$\\mathrm{P}(B\\mid A)=\\dfrac{0{,}2}{0{,}38}=\\dfrac{10}{19}$.}
\\end{vd}
%%@chuong 2H2 | Vectơ và toạ độ trong không gian
\\begin{sangdinhnghia}[Toạ độ của vectơ]
$\\vec u=x\\vec i+y\\vec j+z\\vec k\\Leftrightarrow\\vec u=(x;y;z)$.
\\end{sangdinhnghia}
%%@vidu
\\begin{vd}
Cho $A(1;2;0)$, $B(3;1;4)$. Tìm toạ độ $\\overrightarrow{AB}$.
\\loigiai{$\\overrightarrow{AB}=(2;-1;4)$.}
\\end{vd}
%%@chuong 2D3 | Mức độ phân tán của mẫu số liệu ghép nhóm
\\begin{sangghinho}[Khoảng biến thiên]
$R$ bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu (các nhóm đầu, cuối có tần số khác $0$).
\\end{sangghinho}
%%@vidu
\\begin{vd}
Mẫu số liệu có các nhóm $[0;5)$, $[5;10)$, $[10;15)$. Tính khoảng biến thiên.
\\loigiai{$R=15-0=15$.}
\\end{vd}
`,S=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`%%@phan mc
\\begin{ex}%[12SH1N1-1]
Bốn loại đơn phân cấu tạo nên phân tử DNA là các nucleotide có nitrogenous base là
\\choice
{\\True A, T, G, C}
{A, U, G, C}
{A, T, U, G}
{A, T, U, C}
\\loigiai{Phân tử DNA được cấu tạo từ 4 loại đơn phân nucleotide là A, T, G, C (RNA mới có U thay cho T).}
\\end{ex}
\\begin{ex}%[12SH1N2-1]
Trong quá trình tái bản DNA, enzyme nào sau đây có vai trò lắp ráp các nucleotide tự do theo nguyên tắc bổ sung để tổng hợp mạch mới theo chiều $5'\\to 3'$?
\\choice
{RNA polymerase}
{\\True DNA polymerase}
{Ligase}
{Helicase}
\\loigiai{DNA polymerase xúc tác tổng hợp mạch polynucleotide mới theo chiều $5'\\to 3'$ dựa trên mạch khuôn.}
\\end{ex}
\\begin{ex}%[12SH1H3-1]
Trong cơ chế điều hoà biểu hiện gene của Operon \\textit{lac} ở vi khuẩn \\textit{E. coli}, khi môi trường có lactose thì chất cảm ứng allolactose liên kết với thành phần nào sau đây?
\\choice
{Vùng khởi động $P$}
{Vùng vận hành $O$}
{\\True Protein ức chế}
{Enzyme RNA polymerase}
\\loigiai{Allolactose liên kết với protein ức chế làm biến đổi cấu hình không gian khiến nó không thể bám vào vùng vận hành $O$.}
\\end{ex}
\\begin{ex}%[12SH2N1-1]
Dạng đột biến điểm làm thay thế một cặp nucleotide dẫn đến xuất hiện bộ ba kết thúc sớm trên mRNA được gọi là
\\choice
{đột biến đồng nghĩa}
{đột biến sai nghĩa}
{\\True đột biến vô nghĩa}
{đột biến dịch khung}
\\loigiai{Đột biến vô nghĩa biến một bộ ba mã hoá amino acid thành bộ ba kết thúc ($5'\\mathrm{UAA}3'$, $5'\\mathrm{UAG}3'$, $5'\\mathrm{UGA}3'$).}
\\end{ex}
\\begin{ex}%[12SH2H2-1]
Hội chứng Down ở người có ba nhiễm sắc thể số 21 trong tế bào sinh dưỡng thuộc dạng đột biến nào sau đây?
\\choice
{\\True Đột biến lệch bội thể ba ($2n+1$)}
{Đột biến lệch bội thể một ($2n-1$)}
{Đột biến đa bội thể tam bội ($3n$)}
{Đột biến lặp đoạn nhiễm sắc thể}
\\loigiai{Tế bào sinh dưỡng có $47$ NST ($2n+1$, thừa một NST số 21) là đột biến lệch bội dạng thể ba.}
\\end{ex}
\\begin{ex}%[12SH3N1-1]
Ở đậu Hà Lan, allele $A$ quy định hạt vàng trội hoàn toàn so với allele $a$ quy định hạt xanh. Phép lai $Aa \\times Aa$ cho tỉ lệ kiểu hình ở đời con là
\\choice
{$1$ hạt vàng : $1$ hạt xanh}
{\\True $3$ hạt vàng : $1$ hạt xanh}
{$100\\%$ hạt vàng}
{$1$ hạt vàng : $2$ hạt trung gian : $1$ hạt xanh}
\\loigiai{$Aa \\times Aa \\to 1AA : 2Aa : 1aa$, cho tỉ lệ kiểu hình $3$ hạt vàng : $1$ hạt xanh.}
\\end{ex}
\\begin{ex}%[12SH3H2-1]
Cơ sở tế bào học của hiện tượng hoán vị gene là sự trao đổi chéo giữa hai chromatid khác nguồn trong cặp nhiễm sắc thể kép tương đồng xảy ra ở
\\choice
{\\True kì đầu giảm phân I}
{kì giữa giảm phân I}
{kì sau giảm phân I}
{kì đầu giảm phân II}
\\loigiai{Sự tiếp hợp và trao đổi chéo giữa các chromatid không chị em diễn ra ở kì đầu của giảm phân I.}
\\end{ex}
\\begin{ex}%[12SH4N1-1]
Quần thể nào sau đây đang ở trạng thái cân bằng di truyền theo định luật Hardy--Weinberg?
\\choice
{$0{,}50AA : 0{,}30Aa : 0{,}20aa$}
{$0{,}25AA : 0{,}25Aa : 0{,}50aa$}
{\\True $0{,}36AA : 0{,}48Aa : 0{,}16aa$}
{$0{,}64AA : 0{,}16Aa : 0{,}20aa$}
\\loigiai{Kiểm tra điều kiện $\\sqrt{0{,}36} + \\sqrt{0{,}16} = 0{,}6 + 0{,}4 = 1$ và $2pq = 2\\cdot 0{,}6\\cdot 0{,}4 = 0{,}48$, quần thể đạt cân bằng.}
\\end{ex}
\\begin{ex}%[12SH5N1-1]
Theo thuyết tiến hoá tổng hợp hiện đại, nhân tố tiến hoá nào sau đây làm thay đổi tần số allele và thành phần kiểu gene của quần thể theo một hướng xác định?
\\choice
{Đột biến}
{Phiêu bạt di truyền}
{\\True Chọn lọc tự nhiên}
{Giao phối không ngẫu nhiên}
\\loigiai{Chọn lọc tự nhiên là nhân tố tiến hoá có hướng, giữ lại các kiểu hình thích nghi và đào thải kiểu hình kém thích nghi.}
\\end{ex}
\\begin{ex}%[12SH5N2-1]
Chi trước của người và cánh dơi có cấu tạo xương tương tự nhau dù thực hiện chức năng khác nhau. Đây là ví dụ về
\\choice
{\\True cơ quan tương đồng}
{cơ quan tương tự}
{cơ quan thoái hoá}
{bằng chứng sinh học phân tử}
\\loigiai{Cơ quan tương đồng có cùng nguồn gốc phôi sinh nhưng đảm nhận chức năng khác nhau, phản ánh tiến hoá phân li.}
\\end{ex}
\\begin{ex}%[12SH6N1-1]
Trong hệ sinh thái tự nhiên, nhóm sinh vật nào sau đây luôn thuộc bậc dinh dưỡng cấp 1?
\\choice
{\\True Sinh vật sản xuất}
{Sinh vật tiêu thụ bậc 1}
{Sinh vật tiêu thụ bậc 2}
{Sinh vật phân giải}
\\loigiai{Sinh vật sản xuất (thực vật, tảo, vi khuẩn quang hợp) tổng hợp chất hữu cơ đầu tiên nên thuộc bậc dinh dưỡng cấp 1.}
\\end{ex}
\\begin{ex}%[12SH6H2-1]
Mối quan hệ sinh thái giữa vi khuẩn cố định đạm \\textit{Rhizobium} sống trong nốt sần rễ cây họ Đậu là quan hệ
\\choice
{hội sinh}
{\\True cộng sinh}
{kí sinh}
{cạnh tranh}
\\loigiai{Cả hai loài cùng có lợi và gắn bó chặt chẽ: vi khuẩn cung cấp đạm cho cây, cây cung cấp nơi ở và chất hữu cơ cho vi khuẩn.}
\\end{ex}
%%@phan tf
\\begin{ex}%[12SH1V1-1]
Xét mô hình cấu trúc và cơ chế điều hoà biểu hiện gene của Operon \\textit{lac} ở vi khuẩn \\textit{E. coli} (gồm vùng khởi động $P$, vùng vận hành $O$, các gene cấu trúc $lacZ, lacY, lacA$ và gene điều hoà $lacI$).
\\choiceTF[t]
{Gene điều hoà $lacI$ nằm bên trong thành phần cấu trúc của Operon \\textit{lac}}
{\\True Khi môi trường không có lactose, protein ức chế liên kết với vùng vận hành $O$ ngăn cản quá trình phiên mã}
{\\True Nếu vùng vận hành $O$ bị đột biến mất khả năng liên kết với protein ức chế thì các gene cấu trúc phiên mã ngay cả khi không có lactose}
{\\True Các gene cấu trúc $lacZ, lacY, lacA$ được phiên mã chung trên một phân tử mRNA nên có số lần phiên mã bằng nhau}
\\loigiai{
\\begin{itemchoice}
\\itemch Gene điều hoà $lacI$ nằm ngoài Operon \\textit{lac} nhưng kiểm soát hoạt động của operon.
\\itemch Không có lactose, protein ức chế ở trạng thái hoạt động, bám chặt vào $O$ cản trở RNA polymerase.
\\itemch Mất liên kết ở $O$ khiến RNA polymerase trượt qua tự do, phiên mã liên tục dù không có lactose.
\\itemch Ba gene cấu trúc dùng chung một promoter $P$ nên phiên mã cùng lúc thành một mRNA đa cistron.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12SH3V1-1]
Ở một loài thực vật, allele $A$ quy định thân cao trội hoàn toàn so với $a$ (thân thấp); allele $B$ quy định hoa đỏ trội hoàn toàn so với $b$ (hoa trắng). Thực hiện phép lai phân tích $\\dfrac{AB}{ab} \\times \\dfrac{ab}{ab}$ thu được đời con gồm $40\\%$ thân cao, hoa đỏ : $40\\%$ thân thấp, hoa trắng : $10\\%$ thân cao, hoa trắng : $10\\%$ thân thấp, hoa đỏ.
\\choiceTF[t]
{\\True Hai cặp gene nằm trên cùng một cặp nhiễm sắc thể tương đồng và đã xảy ra hoán vị gene}
{\\True Tần số hoán vị gene ở cơ thể đem lai phân tích là $f = 20\\%$}
{Giao tử mang kiểu gene $\\underline{Ab}$ là giao tử liên kết}
{\\True Nếu cho cơ thể $\\dfrac{AB}{ab}$ tự thụ phấn với tần số hoán vị $20\\%$ ở cả hai giới thì tỉ lệ cây thân thấp, hoa trắng ở đời con là $16\\%$}
\\loigiai{
\\begin{itemchoice}
\\itemch Tỉ lệ đời con khác $1:1:1:1$ và xuất hiện 4 kiểu hình chứng tỏ hai gene liên kết không hoàn toàn.
\\itemch $f = 10\\% + 10\\% = 20\\%$.
\\itemch Giao tử $\\underline{Ab}$ chiếm $10\\% < 25\\%$ nên là giao tử hoán vị (giao tử liên kết là $\\underline{AB}$ và $\\underline{ab}$).
\\itemch Mỗi bên tạo giao tử $\\underline{ab} = 0{,}4$, suy ra tỉ lệ $\\dfrac{ab}{ab} = 0{,}4 \\cdot 0{,}4 = 0{,}16 = 16\\%$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12SH4V2-1]
\\immini[thm]{Cho sơ đồ phả hệ bên mô tả sự di truyền một bệnh ở người do một gene có 2 allele nằm trên nhiễm sắc thể thường quy định (ô vuông: nam, hình tròn: nữ; tô đậm: người bị bệnh). Biết không phát sinh đột biến mới.}{
\\begin{tikzpicture}[scale=0.82]
\\draw[thick] (0,1.4) rectangle (0.55,1.95); \\node[above] at (0.275,1.98) {\\small I-1};
\\draw[thick] (2.0,1.675) circle (0.28); \\node[above] at (2.0,1.98) {\\small I-2};
\\draw[thick] (0.55,1.675)--(1.72,1.675);
\\draw[thick] (1.135,1.675)--(1.135,0.95);
\\draw[thick] (0.35,0.95)--(1.95,0.95);
\\draw[thick] (0.35,0.95)--(0.35,0.58) (1.95,0.95)--(1.95,0.58);
\\draw[thick,fill=sangdam] (0.35,0.3) circle (0.28); \\node[below] at (0.35,0) {\\small II-1};
\\draw[thick] (1.675,0.02) rectangle (2.225,0.57); \\node[below] at (1.95,0) {\\small II-2};
\\end{tikzpicture}}
\\choiceTF[t]
{\\True Bệnh trên do allele lặn nằm trên nhiễm sắc thể thường quy định}
{\\True Cả người bố I-1 và người mẹ I-2 đều có kiểu gene dị hợp tử $Aa$}
{Người con trai II-2 chắc chắn có kiểu gene đồng hợp tử trội $AA$}
{\\True Nếu II-2 kết hôn với một người nữ bình thường có em trai bị bệnh (bố mẹ nữ đều bình thường) thì xác suất sinh con đầu lòng bị bệnh là $\\dfrac{1}{9}$}
\\loigiai{
\\begin{itemchoice}
\\itemch Bố mẹ I-1, I-2 bình thường sinh con gái II-1 bị bệnh nên bệnh do allele lặn trên NST thường quy định.
\\itemch Để sinh con gái $aa$, cả I-1 và I-2 đều phải mang kiểu gene $Aa$.
\\itemch Người II-2 bình thường có thể là $\\dfrac{1}{3}AA$ hoặc $\\dfrac{2}{3}Aa$, không chắc chắn $AA$.
\\itemch Cả II-2 và người vợ đều có xác suất kiểu gene $\\dfrac{2}{3}Aa$, nên xác suất sinh con $aa$ là $\\dfrac{2}{3}\\cdot\\dfrac{2}{3}\\cdot\\dfrac{1}{4}=\\dfrac{1}{9}$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12SH6V1-1]
Xét một chuỗi thức ăn trong hệ sinh thái đồng cỏ: $\\text{Cỏ} \\to \\text{Châu chấu} \\to \\text{Ếch} \\to \\text{Rắn} \\to \\text{Diều hâu}$. Biết năng lượng tích luỹ ở quần thể cỏ là $10^6\\text{ kcal}$ và hiệu suất sinh thái giữa mỗi bậc dinh dưỡng kế tiếp đều đạt $10\\%$.
\\choiceTF[t]
{\\True Châu chấu là sinh vật tiêu thụ bậc 1 và thuộc bậc dinh dưỡng cấp 2}
{\\True Rắn là sinh vật tiêu thụ bậc 3 trong chuỗi thức ăn trên}
{Năng lượng tích luỹ ở quần thể ếch là $10^5\\text{ kcal}$}
{\\True Năng lượng truyền một chiều qua các bậc dinh dưỡng và thất thoát chủ yếu qua hô hấp}
\\loigiai{
\\begin{itemchoice}
\\itemch Cỏ là bậc 1 (sản xuất), châu chấu ăn cỏ nên là tiêu thụ bậc 1, bậc dinh dưỡng cấp 2.
\\itemch Thứ tự tiêu thụ: châu chấu (bậc 1) $\\to$ ếch (bậc 2) $\\to$ rắn (bậc 3).
\\itemch Năng lượng ở châu chấu là $10^5\\text{ kcal}$, ở ếch là $10^5 \\cdot 10\\% = 10^4\\text{ kcal}$.
\\itemch Dòng năng lượng trong hệ sinh thái luôn truyền một chiều và giảm dần qua các bậc dinh dưỡng.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[12SH1V2-1]
Một đoạn phân tử DNA gồm $2400$ nucleotide, trong đó nucleotide loại A chiếm $20\\%$ tổng số nucleotide. Tổng số liên kết hydrogen của đoạn DNA này là bao nhiêu?
\\shortans[oly]{3120}
\\loigiai{$A = T = 20\\%\\cdot 2400 = 480$; $G = C = 30\\%\\cdot 2400 = 720$. Số liên kết hydrogen $H = 2A + 3G = 2\\cdot 480 + 3\\cdot 720 = 3120$.}
\\end{ex}
\\begin{ex}%[12SH1H1-1]
Một phân tử mRNA trưởng thành có chiều dài $510\\text{ nm}$. Phân tử mRNA này được cấu tạo từ bao nhiêu ribonucleotide?
\\shortans[oly]{1500}
\\loigiai{Đổi $510\\text{ nm} = 5100\\text{ \\AA}$. Mỗi ribonucleotide dài $3{,}4\\text{ \\AA}$ nên $rN = \\dfrac{5100}{3{,}4} = 1500$.}
\\end{ex}
\\begin{ex}%[12SH3H1-1]
Biết các cặp gene phân li độc lập và mỗi gene quy định một tính trạng, trội lặn hoàn toàn. Phép lai $AaBbDd \\times AaBbdd$ tạo ra tối đa bao nhiêu loại kiểu hình ở đời con?
\\shortans[oly]{8}
\\loigiai{Mỗi phép lai từng cặp ($Aa\\times Aa$, $Bb\\times Bb$, $Dd\\times dd$) đều cho $2$ loại kiểu hình, nên tổng số loại kiểu hình là $2\\cdot 2\\cdot 2 = 8$.}
\\end{ex}
\\begin{ex}%[12SH4H1-1]
Một quần thể thực vật có thành phần kiểu gene là $0{,}4AA : 0{,}4Aa : 0{,}2aa$. Tần số allele $A$ trong quần thể bằng bao nhiêu?
\\shortans[oly]{0,6}
\\loigiai{Tần số allele $p(A) = 0{,}4 + \\dfrac{0{,}4}{2} = 0{,}6$.}
\\end{ex}
\\begin{ex}%[12SH4V1-1]
Ở một quần thể người đang cân bằng di truyền, tỉ lệ người mắc bệnh bạch tạng (do allele lặn $a$ trên nhiễm sắc thể thường quy định) là $1\\%$. Tỉ lệ phần trăm người bình thường nhưng mang allele gây bệnh ($Aa$) trong quần thể là bao nhiêu?
\\shortans[oly]{18}
\\loigiai{Ta có $q^2 = 0{,}01 \\Rightarrow q = 0{,}1 \\Rightarrow p = 0{,}9$. Tỉ lệ $Aa$ là $2pq = 2\\cdot 0{,}9\\cdot 0{,}1 = 0{,}18 = 18\\%$.}
\\end{ex}
\\begin{ex}%[12SH6H1-1]
Trong một hệ sinh thái ao hồ, năng lượng tích luỹ ở sinh vật sản xuất là $2000\\text{ kcal}$ và ở sinh vật tiêu thụ bậc 1 là $250\\text{ kcal}$. Hiệu suất sinh thái giữa bậc dinh dưỡng cấp 2 so với bậc dinh dưỡng cấp 1 bằng bao nhiêu phần trăm?
\\shortans[oly]{12,5}
\\loigiai{Hiệu suất sinh thái $H = \\dfrac{250}{2000}\\cdot 100\\% = 12{,}5\\%$.}
\\end{ex}
`,O=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),x=`%%@phan mc
\\begin{ex}%[12TH1N1-1]
Trí tuệ nhân tạo (AI) tạo sinh như các mô hình ngôn ngữ lớn có khả năng nổi bật nào sau đây?
\\choice
{\\True Tạo ra văn bản, hình ảnh hoặc mã nguồn mới dựa trên dữ liệu đã được huấn luyện}
{Thay thế hoàn toàn trách nhiệm pháp lí của con người trong mọi quyết định}
{Tự động sửa chữa hư hỏng phần cứng máy tính mà không cần linh kiện}
{Hoạt động hoàn toàn không cần dữ liệu huấn luyện hay thuật toán}
\\loigiai{AI tạo sinh học mẫu từ dữ liệu lớn để sinh nội dung mới (văn bản, hình ảnh, âm thanh, mã lệnh), nhưng vẫn cần con người kiểm chứng và chịu trách nhiệm.}
\\end{ex}
\\begin{ex}%[12TH2N1-1]
Thiết bị mạng nào sau đây có chức năng định tuyến các gói tin giữa các mạng khác nhau (ví dụ giữa mạng cục bộ LAN và Internet)?
\\choice
{Hub}
{Switch tầng 2}
{\\True Router (Bộ định tuyến)}
{Cáp xoắn đôi UTP}
\\loigiai{Router thực hiện định tuyến gói tin dựa trên địa chỉ IP để kết nối các mạng khác nhau với nhau.}
\\end{ex}
\\begin{ex}%[12TH2H2-1]
Trong bộ giao thức TCP/IP, giao thức TCP đảm nhiệm vai trò chính nào sau đây?
\\choice
{Gán địa chỉ vật lí MAC cho card mạng}
{\\True Chia dữ liệu thành gói tin, đánh số thứ tự và kiểm tra truyền tin cậy giữa hai đầu cuối}
{Chuyển đổi tên miền sang địa chỉ IP}
{Phát sóng Wi-Fi trong mạng không dây}
\\loigiai{TCP (Transmission Control Protocol) bảo đảm truyền dữ liệu tin cậy, đúng thứ tự và yêu cầu gửi lại gói tin bị mất.}
\\end{ex}
\\begin{ex}%[12TH3N1-1]
Hành vi nào sau đây thể hiện ứng xử có văn hoá và nhân văn trong không gian mạng?
\\choice
{Đăng tải thông tin cá nhân của người khác khi chưa được phép}
{Chia sẻ tin đồn chưa kiểm chứng để tăng lượt tương tác}
{\\True Tôn trọng quyền riêng tư, kiểm chứng thông tin trước khi chia sẻ và giao tiếp lịch sự}
{Bình luận xúc phạm ngoại hình người khác dưới tài khoản ẩn danh}
\\loigiai{Giao tiếp nhân văn trên mạng đòi hỏi tôn trọng pháp luật, quyền riêng tư và sử dụng ngôn ngữ văn minh.}
\\end{ex}
\\begin{ex}%[12TH4N1-1]
Trong ngôn ngữ HTML, cặp thẻ nào sau đây dùng để tạo một siêu liên kết tới địa chỉ web khác?
\\choice
{\\texttt{<p>...</p>}}
{\\True \\texttt{<a href="...">...</a>}}
{\\texttt{<img src="...">}}
{\\texttt{<ul>...</ul>}}
\\loigiai{Thẻ \\texttt{<a>} (anchor) với thuộc tính \\texttt{href} dùng để tạo siêu liên kết trong tài liệu HTML.}
\\end{ex}
\\begin{ex}%[12TH4N2-1]
Trong HTML, để tạo danh sách có thứ tự (đánh số $1, 2, 3,\\ldots$) ta sử dụng cặp thẻ nào?
\\choice
{\\texttt{<ul>...</ul>}}
{\\True \\texttt{<ol>...</ol>}}
{\\texttt{<table>...</table>}}
{\\texttt{<div>...</div>}}
\\loigiai{\\texttt{<ol>} (ordered list) tạo danh sách có thứ tự, còn \\texttt{<ul>} tạo danh sách không thứ tự.}
\\end{ex}
\\begin{ex}%[12TH4H3-1]
Quy tắc CSS nào sau đây đặt màu chữ đỏ cho tất cả các đoạn văn bản nằm trong thẻ \\texttt{<p>}?
\\choice
{\\texttt{p \\{ background-color: red; \\}}}
{\\True \\texttt{p \\{ color: red; \\}}}
{\\texttt{p \\{ font-size: red; \\}}}
{\\texttt{.p \\{ text-color: red; \\}}}
\\loigiai{Bộ chọn phần tử \\texttt{p} kết hợp thuộc tính \\texttt{color: red;} đổi màu chữ của mọi thẻ \\texttt{<p>}.}
\\end{ex}
\\begin{ex}%[12TH4H4-1]
Trong CSS, thứ tự ưu tiên từ cao đến thấp giữa các bộ chọn sau là
\\choice
{Bộ chọn phần tử $>$ Bộ chọn lớp (\\texttt{.class}) $>$ Bộ chọn định danh (\\texttt{\\#id})}
{\\True Bộ chọn định danh (\\texttt{\\#id}) $>$ Bộ chọn lớp (\\texttt{.class}) $>$ Bộ chọn phần tử}
{Bộ chọn lớp (\\texttt{.class}) $>$ Bộ chọn định danh (\\texttt{\\#id}) $>$ Bộ chọn phần tử}
{Tất cả các bộ chọn luôn có mức ưu tiên bằng nhau}
\\loigiai{Độ đặc hiệu trong CSS xếp theo thứ tự: \\texttt{\\#id} $>$ \\texttt{.class} $>$ tên thẻ (phần tử).}
\\end{ex}
\\begin{ex}%[12TH5N1-1]
Trong cơ sở dữ liệu quan hệ, khoá chính (Primary Key) của một bảng phải thoả mãn điều kiện nào sau đây?
\\choice
{Được phép chứa giá trị rỗng (\\texttt{NULL}) ở nhiều bản ghi}
{\\True Xác định duy nhất mỗi bản ghi và không được nhận giá trị \\texttt{NULL}}
{Luôn phải là kiểu dữ liệu chuỗi kí tự}
{Bắt buộc phải trùng với khoá chính của mọi bảng khác}
\\loigiai{Khoá chính bảo đảm tính duy nhất cho từng hàng (bản ghi) và không được để trống (\\texttt{NOT NULL}).}
\\end{ex}
\\begin{ex}%[12TH5H2-1]
Câu lệnh SQL nào sau đây dùng để lọc các học sinh trong bảng \\texttt{HOCSINH} có điểm trung bình (\\texttt{DTB}) từ $8{,}0$ trở lên?
\\choice
{\\texttt{SELECT * FROM HOCSINH ORDER BY DTB >= 8.0;}}
{\\True \\texttt{SELECT * FROM HOCSINH WHERE DTB >= 8.0;}}
{\\texttt{DELETE FROM HOCSINH WHERE DTB >= 8.0;}}
{\\texttt{UPDATE HOCSINH SET DTB >= 8.0;}}
\\loigiai{Mệnh đề \\texttt{WHERE} trong câu lệnh \\texttt{SELECT} dùng để chỉ định điều kiện lọc bản ghi.}
\\end{ex}
\\begin{ex}%[12TH6H1-1]
Trong ngôn ngữ lập trình Python, kết quả in ra màn hình của đoạn lệnh \\texttt{a = [2, 4, 6, 8]; print(sum(a[1:3]))} là
\\choice
{$6$}
{\\True $10$}
{$12$}
{$18$}
\\loigiai{Cắt lát \\texttt{a[1:3]} lấy phần tử chỉ số $1$ và $2$ là \\texttt{[4, 6]}, do đó \\texttt{sum(a[1:3]) = 10}.}
\\end{ex}
\\begin{ex}%[12TH6H2-1]
Thuật toán tìm kiếm nhị phân (Binary Search) chỉ áp dụng chính xác trên một danh sách khi danh sách đó
\\choice
{chỉ chứa các số nguyên dương}
{\\True đã được sắp xếp theo thứ tự tăng dần hoặc giảm dần}
{có độ dài là một số chẵn}
{không có phần tử nào lớn hơn $100$}
\\loigiai{Tìm kiếm nhị phân chia đôi khoảng tìm kiếm dựa trên tính đơn điệu nên yêu cầu danh sách đã được sắp xếp.}
\\end{ex}
%%@phan tf
\\begin{ex}%[12TH2V1-1]
Một phòng thực hành Tin học có $24$ máy tính để bàn được kết nối với nhau thông qua một thiết bị Switch $24$ cổng, sau đó nối vào một bộ định tuyến Wi-Fi (Router) để truy cập Internet và dùng chung một máy in mạng.
\\choiceTF[t]
{\\True Hệ thống $24$ máy tính trong phòng thực hành tạo thành một mạng cục bộ (LAN)}
{\\True Router giúp các máy tính trong phòng kết nối được ra mạng Internet bên ngoài}
{Để $24$ máy tính chia sẻ cùng một máy in mạng, bắt buộc phải cắm trực tiếp cáp USB từ máy in tới từng máy tính}
{\\True Nếu bật chế độ chia sẻ thư mục công cộng không đặt mật khẩu trong mạng LAN thì dữ liệu có nguy cơ bị truy cập trái phép}
\\loigiai{
\\begin{itemchoice}
\\itemch Các thiết bị kết nối trong phạm vi một phòng/toà nhà qua Switch tạo thành mạng LAN.
\\itemch Router định tuyến lưu lượng giữa mạng LAN nội bộ và nhà cung cấp dịch vụ Internet.
\\itemch Máy in mạng chỉ cần kết nối vào Switch/Router là toàn bộ máy trong LAN có thể in qua mạng.
\\itemch Chia sẻ công cộng không phân quyền khiến mọi máy trong mạng đều có thể đọc hoặc xoá dữ liệu.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12TH4V1-1]
Một học sinh viết đoạn mã HTML và CSS sau để tạo thẻ giới thiệu câu lạc bộ Tin học của trường:
\\begin{tcolorbox}[colback=sangnhat!50,colframe=sangvua!60,boxrule=0.5pt,arc=4pt,left=6pt,right=6pt,top=4pt,bottom=4pt]
\\ttfamily\\small
<style> .card \\{ border: 1px solid \\#0B4F8A; padding: 12px; \\} \\#title \\{ color: blue; \\} </style>\\\\
<div class="card"><h2 id="title">CLB Tin học</h2><p>Học lập trình và thiết kế web.</p></div>
\\end{tcolorbox}
\\choiceTF[t]
{\\True Khối \\texttt{<div>} sẽ có đường viền màu xanh dương và khoảng đệm bên trong là \\texttt{12px}}
{\\True Dòng chữ \`\`CLB Tin học'' hiển thị màu xanh dương nhờ bộ chọn định danh \\texttt{\\#title}}
{Thẻ \\texttt{<h2>} dùng để chèn ảnh minh hoạ vào trang web}
{\\True Nếu bổ sung thêm thuộc tính \\texttt{text-align: center;} vào lớp \\texttt{.card} thì văn bản bên trong thẻ sẽ được căn giữa}
\\loigiai{
\\begin{itemchoice}
\\itemch Lớp \\texttt{.card} gán \\texttt{border} và \\texttt{padding: 12px} cho thẻ \\texttt{<div class="card">}.
\\itemch Bộ chọn \\texttt{\\#title} khớp với \\texttt{id="title"} và đặt \\texttt{color: blue}.
\\itemch Thẻ \\texttt{<h2>} là tiêu đề cấp 2, không phải thẻ chèn ảnh (\\texttt{<img>}).
\\itemch Thuộc tính \\texttt{text-align: center} có tính kế thừa nên căn giữa văn bản của các thẻ con bên trong.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12TH6V1-1]
\\textit{(Định hướng Khoa học máy tính)} Xét đoạn chương trình Python sau đây:
\\begin{tcolorbox}[colback=sangnhat!50,colframe=sangvua!60,boxrule=0.5pt,arc=4pt,left=6pt,right=6pt,top=4pt,bottom=4pt]
\\ttfamily\\small
def dem\\_chan(arr):\\\\
\\quad c = 0\\\\
\\quad for x in arr:\\\\
\\qquad if x \\% 2 == 0: c += 1\\\\
\\quad return c\\\\
print(dem\\_chan([3, 8, 5, 12, 7, 4]))
\\end{tcolorbox}
\\choiceTF[t]
{\\True Hàm \\texttt{dem\\_chan(arr)} thực hiện đếm số lượng số chẵn trong danh sách \\texttt{arr}}
{\\True Khi chạy chương trình trên, kết quả in ra màn hình là $3$}
{Độ phức tạp thời gian của hàm \\texttt{dem\\_chan} với danh sách $n$ phần tử là $O(n^2)$}
{\\True Nếu thay \\texttt{c += 1} thành \\texttt{c += x} thì hàm sẽ trả về tổng các số chẵn trong danh sách}
\\loigiai{
\\begin{itemchoice}
\\itemch Vòng lặp duyệt từng phần tử và tăng biến đếm \\texttt{c} mỗi khi \\texttt{x \\% 2 == 0}.
\\itemch Trong \\texttt{[3, 8, 5, 12, 7, 4]} có $3$ số chẵn là $8, 12, 4$.
\\itemch Hàm chỉ có một vòng lặp đơn duyệt qua $n$ phần tử nên độ phức tạp là $O(n)$.
\\itemch Cộng dồn \\texttt{c += x} sẽ tính tổng các phần tử chẵn ($8 + 12 + 4 = 24$).
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12TH5V1-1]
\\textit{(Định hướng Tin học ứng dụng)} Một thư viện trường học quản lí mượn sách bằng CSDL quan hệ gồm hai bảng: \\texttt{SACH(\\underline{MaSach}, TenSach, TacGia, NamXB)} và \\texttt{MUONSACH(\\underline{MaPhieu}, MaHS, MaSach, NgayMuon)}.
\\choiceTF[t]
{\\True Trường \\texttt{MaSach} là khoá chính của bảng \\texttt{SACH} và là khoá ngoài trong bảng \\texttt{MUONSACH}}
{\\True Mối liên kết qua \\texttt{MaSach} giúp truy vấn được tên sách ứng với từng phiếu mượn}
{Một học sinh chỉ có thể xuất hiện tối đa một lần trong bảng \\texttt{MUONSACH}}
{\\True Câu lệnh \\texttt{SELECT TenSach FROM SACH WHERE NamXB >= 2022;} liệt kê tên các sách xuất bản từ năm 2022 trở lại đây}
\\loigiai{
\\begin{itemchoice}
\\itemch \\texttt{MaSach} định danh duy nhất sách trong bảng \\texttt{SACH} và tham chiếu sang bảng \\texttt{MUONSACH}.
\\itemch Phép kết nối (\\texttt{JOIN}) hai bảng theo \\texttt{MaSach} lấy đầy đủ thông tin sách và phiếu mượn.
\\itemch Khoá chính bảng \\texttt{MUONSACH} là \\texttt{MaPhieu} nên một học sinh (\\texttt{MaHS}) có thể mượn nhiều lần với các mã phiếu khác nhau.
\\itemch Cú pháp SQL hợp lệ, lọc đúng bản ghi có \\texttt{NamXB >= 2022}.
\\end{itemchoice}}
\\end{ex}
`,D=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`%%@phan mc
\\begin{ex}%[9T1N1-1]
Điều kiện xác định của biểu thức $\\sqrt{2x - 6}$ là
\\choice
{$x > 3$}
{\\True $x \\ge 3$}
{$x \\le 3$}
{$x \\ge -3$}
\\loigiai{Biểu thức $\\sqrt{2x - 6}$ xác định khi $2x - 6 \\ge 0 \\Leftrightarrow x \\ge 3$.}
\\end{ex}
\\begin{ex}%[9T1N2-1]
Căn bậc hai số học của $81$ là
\\choice
{$-9$}
{$\\pm 9$}
{\\True $9$}
{$81$}
\\loigiai{Vì $9 > 0$ và $9^2 = 81$ nên căn bậc hai số học của $81$ là $9$.}
\\end{ex}
\\begin{ex}%[9T2N1-1]
Cặp số $(x; y)$ nào sau đây là nghiệm của hệ phương trình $\\begin{cases} x + y = 5 \\\\ x - y = 1 \\end{cases}$?
\\choice
{$(2; 3)$}
{\\True $(3; 2)$}
{$(4; 1)$}
{$(1; 4)$}
\\loigiai{Cộng hai phương trình được $2x = 6 \\Leftrightarrow x = 3$, suy ra $y = 2$.}
\\end{ex}
\\begin{ex}%[9T3N1-1]
Đồ thị hàm số $y = 2x^2$ đi qua điểm nào sau đây?
\\choice
{$A(1; 4)$}
{\\True $B(-2; 8)$}
{$C(2; 4)$}
{$D(-1; -2)$}
\\loigiai{Thay $x = -2$ vào $y = 2x^2$ được $y = 2\\cdot(-2)^2 = 8$, nên đồ thị đi qua $B(-2;8)$.}
\\end{ex}
\\begin{ex}%[9T3H2-1]
Tổng hai nghiệm của phương trình bậc hai $2x^2 - 7x + 3 = 0$ bằng
\\choice
{$-\\dfrac{7}{2}$}
{\\True $\\dfrac{7}{2}$}
{$\\dfrac{3}{2}$}
{$7$}
\\loigiai{Ta có $\\Delta = (-7)^2 - 4\\cdot 2\\cdot 3 = 25 > 0$. Theo định lí Viète, $x_1 + x_2 = -\\dfrac{-7}{2} = \\dfrac{7}{2}$.}
\\end{ex}
\\begin{ex}%[9T4N1-1]
Gieo một con xúc xắc cân đối và đồng chất một lần. Xác suất của biến cố \`\`Số chấm xuất hiện là số chẵn'' bằng
\\choice
{$\\dfrac{1}{6}$}
{$\\dfrac{1}{3}$}
{\\True $\\dfrac{1}{2}$}
{$\\dfrac{2}{3}$}
\\loigiai{Không gian mẫu có $6$ kết quả, có $3$ kết quả thuận lợi là $\\{2; 4; 6\\}$, nên $P = \\dfrac{3}{6} = \\dfrac{1}{2}$.}
\\end{ex}
\\begin{ex}%[9T5N1-1]
Tam giác $ABC$ vuông tại $A$ có $AB = 6\\text{ cm}$, $AC = 8\\text{ cm}$. Giá trị của $\\sin B$ bằng
\\choice
{$\\dfrac{3}{5}$}
{\\True $\\dfrac{4}{5}$}
{$\\dfrac{3}{4}$}
{$\\dfrac{4}{3}$}
\\loigiai{Theo định lí Pythagore, $BC = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$. Khi đó $\\sin B = \\dfrac{AC}{BC} = \\dfrac{8}{10} = \\dfrac{4}{5}$.}
\\end{ex}
\\begin{ex}%[9T6N1-1]
Một hình trụ có bán kính đáy $R = 3\\text{ cm}$ và chiều cao $h = 5\\text{ cm}$. Thể tích của hình trụ đó bằng
\\choice
{$15\\pi\\text{ cm}^3$}
{$30\\pi\\text{ cm}^3$}
{\\True $45\\pi\\text{ cm}^3$}
{$75\\pi\\text{ cm}^3$}
\\loigiai{Thể tích hình trụ là $V = \\pi R^2 h = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi\\text{ cm}^3$.}
\\end{ex}
%%@phan tf
\\begin{ex}%[9T3V1-1]
Cho phương trình bậc hai $x^2 - 6x + 5 = 0$ có hai nghiệm $x_1, x_2$.
\\choiceTF[t]
{\\True Biệt thức thu gọn của phương trình là $\\Delta' = 4 > 0$}
{\\True Tổng và tích hai nghiệm lần lượt là $x_1 + x_2 = 6$ và $x_1 x_2 = 5$}
{Hai nghiệm của phương trình là hai số trái dấu}
{\\True Giá trị của biểu thức $M = x_1^2 + x_2^2$ bằng $26$}
\\loigiai{
\\begin{itemchoice}
\\itemch $\\Delta' = (-3)^2 - 1\\cdot 5 = 4 > 0$.
\\itemch Theo hệ thức Viète: $x_1 + x_2 = 6$ và $x_1 x_2 = 5$.
\\itemch Vì $x_1 x_2 = 5 > 0$ và $x_1 + x_2 = 6 > 0$ nên phương trình có hai nghiệm dương ($1$ và $5$).
\\itemch $M = (x_1 + x_2)^2 - 2x_1 x_2 = 6^2 - 2\\cdot 5 = 26$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[9T5V1-1]
Cho đường tròn $(O; 5\\text{ cm})$ và dây cung $AB = 8\\text{ cm}$. Kẻ $OH \\perp AB$ tại $H$.
\\choiceTF[t]
{\\True Điểm $H$ là trung điểm của dây cung $AB$}
{\\True Khoảng cách từ tâm $O$ đến dây cung $AB$ bằng $3\\text{ cm}$}
{Góc $\\widehat{AOB}$ là góc nhọn nhỏ hơn $60^\\circ$}
{\\True Diện tích tam giác $OAB$ bằng $12\\text{ cm}^2$}
\\loigiai{
\\begin{itemchoice}
\\itemch Đường kính vuông góc với một dây thì đi qua trung điểm của dây ấy nên $HA = HB = 4\\text{ cm}$.
\\itemch $OH = \\sqrt{OA^2 - HA^2} = \\sqrt{5^2 - 4^2} = 3\\text{ cm}$.
\\itemch $\\sin\\widehat{AOH} = \\dfrac{4}{5} = 0{,}8 \\Rightarrow \\widehat{AOH} \\approx 53{,}1^\\circ \\Rightarrow \\widehat{AOB} \\approx 106{,}3^\\circ$ (góc tù).
\\itemch $S_{OAB} = \\dfrac{1}{2} OH \\cdot AB = \\dfrac{1}{2} \\cdot 3 \\cdot 8 = 12\\text{ cm}^2$.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[9T1H1-1]
Tính giá trị của biểu thức $A = \\sqrt{16} + \\sqrt{25} - \\sqrt{9}$.
\\shortans[oly]{6}
\\loigiai{$A = 4 + 5 - 3 = 6$.}
\\end{ex}
\\begin{ex}%[9T2H1-1]
Biết $(x_0; y_0)$ là nghiệm của hệ phương trình $\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}$. Tính giá trị $x_0 + y_0$.
\\shortans[oly]{4}
\\loigiai{Cộng hai phương trình được $3x = 9 \\Rightarrow x_0 = 3$, suy ra $y_0 = 1$. Do đó $x_0 + y_0 = 4$.}
\\end{ex}
\\begin{ex}%[9T3H3-1]
Gọi $x_1, x_2$ là hai nghiệm của phương trình $x^2 - 5x + 6 = 0$. Tính giá trị biểu thức $x_1^2 + x_2^2$.
\\shortans[oly]{13}
\\loigiai{$x_1 + x_2 = 5$, $x_1 x_2 = 6 \\Rightarrow x_1^2 + x_2^2 = 5^2 - 2\\cdot 6 = 13$.}
\\end{ex}
\\begin{ex}%[9T6H1-1]
Một hình nón có bán kính đáy $r = 3\\text{ cm}$ và chiều cao $h = 4\\text{ cm}$. Độ dài đường sinh của hình nón bằng bao nhiêu xentimét?
\\shortans[oly]{5}
\\loigiai{Độ dài đường sinh $\\ell = \\sqrt{r^2 + h^2} = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$.}
\\end{ex}
%%@phan tl
\\begin{bt}%[9T1V1-1]
Rút gọn biểu thức $P = \\left(\\dfrac{1}{\\sqrt{x}-1} - \\dfrac{1}{\\sqrt{x}+1}\\right)\\cdot\\dfrac{x - 1}{2}$ với $x \\ge 0,\\ x \\ne 1$.
\\dapso{$1$}
\\loigiai{Với $x \\ge 0,\\ x \\ne 1$, ta có:
$P = \\dfrac{(\\sqrt{x}+1) - (\\sqrt{x}-1)}{(\\sqrt{x}-1)(\\sqrt{x}+1)} \\cdot \\dfrac{x-1}{2} = \\dfrac{2}{x-1}\\cdot\\dfrac{x-1}{2} = 1$.}
\\end{bt}
\\begin{bt}%[9T2V1-1]
Hai tổ sản xuất cùng làm chung một công việc thì hoàn thành sau $12$ giờ. Nếu tổ thứ nhất làm một mình trong $4$ giờ rồi nghỉ, tổ thứ hai làm tiếp một mình trong $6$ giờ thì cả hai tổ làm được $40\\%$ công việc. Hỏi nếu làm riêng thì mỗi tổ hoàn thành công việc đó trong bao lâu?
\\dapso{Tổ 1: $20$ giờ; Tổ 2: $30$ giờ}
\\loigiai{Gọi thời gian làm riêng của tổ 1 và tổ 2 lần lượt là $x, y$ (giờ; $x, y > 12$). Ta có hệ phương trình:
$\\begin{cases}\\dfrac{1}{x} + \\dfrac{1}{y} = \\dfrac{1}{12}\\\\[4pt] \\dfrac{4}{x} + \\dfrac{6}{y} = \\dfrac{2}{5}\\end{cases} \\Leftrightarrow \\begin{cases}\\dfrac{1}{x} = \\dfrac{1}{20}\\\\[4pt] \\dfrac{1}{y} = \\dfrac{1}{30}\\end{cases} \\Leftrightarrow \\begin{cases}x = 20\\\\ y = 30.\\end{cases}$
Vậy tổ 1 làm riêng hết $20$ giờ, tổ 2 làm riêng hết $30$ giờ.}
\\end{bt}
\\begin{bt}%[9T5V2-1]
Cho đường tròn $(O; R)$ và điểm $M$ nằm ngoài đường tròn sao cho $OM = 2R$. Từ $M$ kẻ hai tiếp tuyến $MA, MB$ tới $(O)$ ($A, B$ là các tiếp điểm).
\\begin{center}
\\begin{tikzpicture}[scale=0.72]
\\coordinate[label=below:$O$] (O) at (0,0);
\\coordinate[label=right:$M$] (M) at (3.2,0);
\\coordinate[label=above:$A$] (A) at (0.8,1.386);
\\coordinate[label=below:$B$] (B) at (0.8,-1.386);
\\draw[thick] (O) circle (1.6);
\\draw[thick,sangdam] (M)--(A)--(O)--(B)--(M) (O)--(M);
\\fill (O) circle (1.4pt) (M) circle (1.4pt) (A) circle (1.4pt) (B) circle (1.4pt);
\\end{tikzpicture}
\\end{center}
\\begin{enumEX}[a)]{1}
\\item Chứng minh tứ giác $MAOB$ nội tiếp đường tròn.
\\item Tính độ dài $MA$ và số đo góc $\\widehat{AMB}$ theo $R$.
\\end{enumEX}
\\dapso{$MA = R\\sqrt{3}$, $\\widehat{AMB} = 60^\\circ$}
\\loigiai{
\\begin{enumEX}[a)]{1}
\\item Do $MA, MB$ là tiếp tuyến nên $\\widehat{OAM} = \\widehat{OBM} = 90^\\circ$. Suy ra $\\widehat{OAM} + \\widehat{OBM} = 180^\\circ$, vậy tứ giác $MAOB$ nội tiếp đường tròn đường kính $OM$.
\\item Trong $\\triangle OAM$ vuông tại $A$: $MA = \\sqrt{OM^2 - OA^2} = \\sqrt{4R^2 - R^2} = R\\sqrt{3}$. Lại có $\\sin\\widehat{AMO} = \\dfrac{OA}{OM} = \\dfrac{1}{2} \\Rightarrow \\widehat{AMO} = 30^\\circ \\Rightarrow \\widehat{AMB} = 60^\\circ$.
\\end{enumEX}}
\\end{bt}
`,V=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),p=`%%@phan mc
\\begin{ex}%[12VL1N1-1]
Quá trình chuyển từ thể rắn sang thể lỏng của các chất được gọi là
\\choice
{\\True sự nóng chảy}
{sự đông đặc}
{sự bay hơi}
{sự ngưng tụ}
\\loigiai{Sự nóng chảy là quá trình chuyển từ thể rắn sang thể lỏng của chất.}
\\end{ex}
\\begin{ex}%[12VL1N2-1]
Nhiệt lượng $Q$ cần truyền cho một vật có khối lượng $m$, nhiệt dung riêng $c$ để nhiệt độ của vật tăng thêm $\\Delta T$ được tính bằng công thức
\\choice
{$Q = \\dfrac{mc}{\\Delta T}$}
{\\True $Q = mc\\Delta T$}
{$Q = \\dfrac{c\\Delta T}{m}$}
{$Q = m\\Delta T$}
\\loigiai{Công thức tính nhiệt lượng thu vào khi vật tăng nhiệt độ là $Q = mc\\Delta T$.}
\\end{ex}
\\begin{ex}%[12VL1H3-1]
Một khối khí nhận nhiệt lượng $500\\text{ J}$ và thực hiện công $200\\text{ J}$ lên môi trường bên ngoài. Độ biến thiên nội năng $\\Delta U$ của khối khí bằng
\\choice
{$700\\text{ J}$}
{\\True $300\\text{ J}$}
{$-300\\text{ J}$}
{$-700\\text{ J}$}
\\loigiai{Theo định luật I nhiệt động lực học: $\\Delta U = A + Q$. Khí nhận nhiệt nên $Q = +500\\text{ J}$, khí thực hiện công nên $A = -200\\text{ J}$. Suy ra $\\Delta U = -200 + 500 = 300\\text{ J}$.}
\\end{ex}
\\begin{ex}%[12VL2N1-1]
Trong quá trình đẳng nhiệt của một lượng khí lí tưởng xác định, mối liên hệ giữa áp suất $p$ và thể tích $V$ là
\\choice
{\\True $pV = \\text{hằng số}$}
{$\\dfrac{p}{V} = \\text{hằng số}$}
{$p + V = \\text{hằng số}$}
{$p^2V = \\text{hằng số}$}
\\loigiai{Theo định luật Boyle, ở nhiệt độ không đổi thì tích $pV$ của một lượng khí xác định luôn không đổi.}
\\end{ex}
\\begin{ex}%[12VL2H2-1]
\\immini[thm]{Hình bên biểu diễn hai đường đẳng áp của cùng một lượng khí lí tưởng ứng với hai giá trị áp suất $p_1$ và $p_2$ trong hệ toạ độ $(V,T)$. Kết luận nào sau đây đúng?
\\haicot
{\\True $p_1 < p_2$}
{$p_1 > p_2$}
{$p_1 = p_2$}
{$p_1 = 2p_2$}
}{
\\begin{tikzpicture}[scale=0.78,>=stealth]
\\draw[->] (0,0)--(3.4,0) node[below]{$T$};
\\draw[->] (0,0)--(0,2.7) node[left]{$V$};
\\node[below left] at (0,0) {$O$};
\\draw[dashed] (0,0)--(0.6,0.9);
\\draw[thick,sangdam] (0.6,0.9)--(1.7,2.55) node[right]{$p_1$};
\\draw[dashed] (0,0)--(0.9,0.55);
\\draw[thick,sangvua] (0.9,0.55)--(2.9,1.75) node[right]{$p_2$};
\\end{tikzpicture}}
\\loigiai{Từ phương trình trạng thái $V = \\dfrac{nR}{p}T$, đường đẳng áp nào có độ dốc lớn hơn thì ứng với áp suất nhỏ hơn. Do đó $p_1 < p_2$.}
\\end{ex}
\\begin{ex}%[12VL2N3-1]
Động năng tịnh tiến trung bình của phân tử khí lí tưởng ở nhiệt độ tuyệt đối $T$ được xác định bởi hệ thức nào sau đây (với $k$ là hằng số Boltzmann)?
\\choice
{$E_d = \\dfrac{1}{2}kT$}
{$E_d = kT$}
{\\True $E_d = \\dfrac{3}{2}kT$}
{$E_d = 3kT$}
\\loigiai{Động năng tịnh tiến trung bình của phân tử khí lí tưởng tỉ lệ thuận với nhiệt độ tuyệt đối: $E_d = \\dfrac{3}{2}kT$.}
\\end{ex}
\\begin{ex}%[12VL3N1-1]
Một đoạn dây dẫn thẳng dài $\\ell$ mang dòng điện cường độ $I$ đặt trong từ trường đều có cảm ứng từ $\\vec{B}$ hợp với chiều dòng điện một góc $\\alpha$. Độ lớn lực từ tác dụng lên đoạn dây là
\\choice
{$F = BI\\ell\\cos\\alpha$}
{\\True $F = BI\\ell\\sin\\alpha$}
{$F = BI\\ell\\tan\\alpha$}
{$F = \\dfrac{BI}{\\ell}\\sin\\alpha$}
\\loigiai{Độ lớn lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường đều là $F = BI\\ell\\sin\\alpha$.}
\\end{ex}
\\begin{ex}%[12VL3N2-1]
Đơn vị của từ thông trong hệ đo lường quốc tế SI là
\\choice
{Tesla ($\\mathrm{T}$)}
{\\True Weber ($\\mathrm{Wb}$)}
{Henry ($\\mathrm{H}$)}
{Volt ($\\mathrm{V}$)}
\\loigiai{Đơn vị SI của từ thông $\\Phi = BS\\cos\\alpha$ là Weber ($\\mathrm{Wb}$), với $1\\text{ Wb} = 1\\text{ T}\\cdot\\mathrm{m}^2$.}
\\end{ex}
\\begin{ex}%[12VL3H3-1]
Dòng điện xoay chiều chạy qua một đoạn mạch có biểu thức $i = 4\\cos(100\\pi t)$ (A), với $t$ tính bằng giây. Cường độ dòng điện hiệu dụng và tần số của dòng điện lần lượt là
\\choice
{$4\\text{ A}$ và $100\\text{ Hz}$}
{$4\\text{ A}$ và $50\\text{ Hz}$}
{\\True $2\\sqrt{2}\\text{ A}$ và $50\\text{ Hz}$}
{$2\\sqrt{2}\\text{ A}$ và $100\\text{ Hz}$}
\\loigiai{Cường độ hiệu dụng $I = \\dfrac{I_0}{\\sqrt{2}} = \\dfrac{4}{\\sqrt{2}} = 2\\sqrt{2}\\text{ A}$; tần số $f = \\dfrac{\\omega}{2\\pi} = \\dfrac{100\\pi}{2\\pi} = 50\\text{ Hz}$.}
\\end{ex}
\\begin{ex}%[12VL4N1-1]
Số neutron có trong hạt nhân nguyên tử $^{235}_{92}\\mathrm{U}$ là
\\choice
{$92$}
{$235$}
{\\True $143$}
{$327$}
\\loigiai{Số neutron của hạt nhân là $N = A - Z = 235 - 92 = 143$.}
\\end{ex}
\\begin{ex}%[12VL4N2-1]
Trong các loại tia phóng xạ sau đây, tia nào không bị lệch khi đi qua điện trường đều và từ trường đều?
\\choice
{Tia $\\alpha$}
{Tia $\\beta^-$}
{Tia $\\beta^+$}
{\\True Tia $\\gamma$}
\\loigiai{Tia $\\gamma$ có bản chất là sóng điện từ bước sóng rất ngắn, không mang điện tích nên không bị lệch trong điện trường và từ trường.}
\\end{ex}
\\begin{ex}%[12VL4H3-1]
Một mẫu chất phóng xạ có chu kì bán rã $T$. Sau khoảng thời gian $t = 2T$ kể từ thời điểm ban đầu, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại chưa bị phân rã là
\\choice
{$50\\%$}
{\\True $25\\%$}
{$75\\%$}
{$12{,}5\\%$}
\\loigiai{Số hạt nhân còn lại sau thời gian $t = 2T$ là $N = N_0 \\cdot 2^{-t/T} = N_0 \\cdot 2^{-2} = \\dfrac{N_0}{4} = 25\\%\\,N_0$.}
\\end{ex}
%%@phan tf
\\begin{ex}%[12VL1V1-1]
Một ấm điện có công suất định mức $P = 1500\\text{ W}$ dùng để đun sôi $1{,}5\\text{ kg}$ nước từ nhiệt độ ban đầu $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$ ở áp suất chuẩn. Biết nhiệt dung riêng của nước là $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$ và hiệu suất của ấm đạt $80\\%$.
\\choiceTF[t]
{\\True Độ tăng nhiệt độ của nước là $\\Delta T = 80\\text{ K}$}
{\\True Nhiệt lượng có ích mà nước thu vào để sôi là $504\\text{ kJ}$}
{Điện năng mà ấm tiêu thụ trong quá trình đun nước là $504\\text{ kJ}$}
{\\True Thời gian để đun sôi lượng nước trên là $7\\text{ phút}$}
\\loigiai{
\\begin{itemchoice}
\\itemch $\\Delta T = 100 - 20 = 80^\\circ\\text{C} = 80\\text{ K}$.
\\itemch $Q_{\\text{ích}} = mc\\Delta T = 1{,}5 \\cdot 4200 \\cdot 80 = 504\\,000\\text{ J} = 504\\text{ kJ}$.
\\itemch Do hiệu suất $H = 80\\%$ nên điện năng tiêu thụ là $A = \\dfrac{Q_{\\text{ích}}}{0{,}8} = 630\\text{ kJ}$.
\\itemch Thời gian đun $t = \\dfrac{A}{P} = \\dfrac{630\\,000}{1500} = 420\\text{ s} = 7\\text{ phút}$.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12VL2V2-1]
Một lượng khí lí tưởng xác định thực hiện chuỗi biến đổi từ trạng thái $(1)$ có $p_1 = 2\\text{ atm}$, $V_1 = 3\\text{ lít}$, $T_1 = 300\\text{ K}$, dãn đẳng nhiệt sang trạng thái $(2)$ có $V_2 = 6\\text{ lít}$, sau đó đun nóng đẳng tích sang trạng thái $(3)$ có $T_3 = 450\\text{ K}$.
\\choiceTF[t]
{\\True Quá trình biến đổi từ $(1)$ sang $(2)$ tuân theo định luật Boyle}
{\\True Áp suất của khối khí ở trạng thái $(2)$ bằng $1\\text{ atm}$}
{Áp suất của khối khí ở trạng thái $(3)$ bằng $2\\text{ atm}$}
{Trong quá trình biến đổi từ $(2)$ sang $(3)$, khối khí thực hiện công dương lên piston}
\\loigiai{
\\begin{itemchoice}
\\itemch Quá trình $(1)\\to(2)$ là đẳng nhiệt nên tuân theo định luật Boyle.
\\itemch $p_2 = \\dfrac{p_1 V_1}{V_2} = \\dfrac{2\\cdot 3}{6} = 1\\text{ atm}$.
\\itemch Quá trình $(2)\\to(3)$ đẳng tích ($T_2 = T_1 = 300\\text{ K}$) nên $p_3 = p_2\\dfrac{T_3}{T_2} = 1\\cdot\\dfrac{450}{300} = 1{,}5\\text{ atm}$.
\\itemch Quá trình $(2)\\to(3)$ đẳng tích ($\\Delta V = 0$) nên khí không thực hiện công ($A = 0$).
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12VL3V2-1]
\\immini[thm]{Một thanh kim loại $MN$ dài $\\ell = 0{,}5\\text{ m}$ trượt không ma sát với tốc độ không đổi $v = 4\\text{ m/s}$ trên hai thanh ray song song đặt trong từ trường đều $B = 0{,}4\\text{ T}$ vuông góc với mặt phẳng khung. Hai đầu ray nối với điện trở $R = 2\\,\\Omega$, bỏ qua điện trở dây nối và thanh $MN$.}{
\\begin{tikzpicture}[scale=0.8,>=stealth]
\\draw[thick] (0,0)--(3.4,0) (0,1.6)--(3.4,1.6);
\\draw[thick] (0,0)--(0,0.45) (0,1.15)--(0,1.6);
\\draw[thick,fill=sangnhat] (-0.22,0.45) rectangle (0.22,1.15);
\\node[left] at (-0.25,0.8) {$R$};
\\draw[very thick,sangdam] (2.2,-0.15)--(2.2,1.75) node[above]{$M$};
\\node[below] at (2.2,-0.15) {$N$};
\\draw[->,thick,sangvua] (2.2,0.8)--(3.1,0.8) node[right]{$\\vec{v}$};
\\foreach \\x in {0.8,1.5,2.8} \\foreach \\y in {0.4,1.2} \\node[gray,scale=0.8] at (\\x,\\y) {$\\otimes$};
\\node[above right] at (0.6,1.6) {$\\vec{B}$};
\\end{tikzpicture}}
\\choiceTF[t]
{\\True Suất điện động cảm ứng xuất hiện trong thanh $MN$ có độ lớn $0{,}8\\text{ V}$}
{\\True Cường độ dòng điện cảm ứng chạy qua điện trở $R$ bằng $0{,}4\\text{ A}$}
{Lực từ cản trở chuyển động của thanh $MN$ có độ lớn $0{,}8\\text{ N}$}
{\\True Nếu thanh $MN$ chuyển động theo chiều ngược lại thì chiều dòng điện cảm ứng đảo ngược}
\\loigiai{
\\begin{itemchoice}
\\itemch Độ lớn suất điện động cảm ứng $e_c = B\\ell v = 0{,}4 \\cdot 0{,}5 \\cdot 4 = 0{,}8\\text{ V}$.
\\itemch Cường độ dòng điện cảm ứng $I = \\dfrac{e_c}{R} = \\dfrac{0{,}8}{2} = 0{,}4\\text{ A}$.
\\itemch Lực từ tác dụng lên thanh $F = BI\\ell = 0{,}4 \\cdot 0{,}4 \\cdot 0{,}5 = 0{,}08\\text{ N}$.
\\itemch Theo quy tắc bàn tay phải (hay định luật Lenz), đổi chiều $\\vec{v}$ làm đổi chiều dòng cảm ứng.
\\end{itemchoice}}
\\end{ex}
\\begin{ex}%[12VL4V2-1]
Trong y học hạt nhân, đồng vị phóng xạ iodine $^{131}_{53}\\mathrm{I}$ được sử dụng để điều trị bệnh tuyến giáp. Biết $^{131}_{53}\\mathrm{I}$ phóng xạ $\\beta^-$ với chu kì bán rã $T = 8\\text{ ngày}$. Ban đầu một bệnh nhân được truyền mẫu chứa $16\\text{ mg}$ chất phóng xạ $^{131}_{53}\\mathrm{I}$.
\\choiceTF[t]
{\\True Hạt nhân con tạo thành sau phân rã $\\beta^-$ là $^{131}_{54}\\mathrm{Xe}$}
{Hằng số phóng xạ của $^{131}_{53}\\mathrm{I}$ tăng lên khi nhiệt độ cơ thể bệnh nhân tăng}
{\\True Sau $24\\text{ ngày}$, khối lượng $^{131}_{53}\\mathrm{I}$ còn lại trong mẫu là $2\\text{ mg}$}
{Sau $16\\text{ ngày}$, độ phóng xạ của mẫu giảm còn một nửa so với ban đầu}
\\loigiai{
\\begin{itemchoice}
\\itemch Phương trình phân rã: $^{131}_{53}\\mathrm{I} \\to {}^{131}_{54}\\mathrm{Xe} + {}^{0}_{-1}\\mathrm{e} + \\tilde{\\nu}_e$.
\\itemch Quá trình phóng xạ có tính tự phát, hằng số phóng xạ $\\lambda$ không phụ thuộc nhiệt độ hay tác động ngoại cảnh.
\\itemch $t = 24\\text{ ngày} = 3T \\Rightarrow m = \\dfrac{m_0}{2^3} = \\dfrac{16}{8} = 2\\text{ mg}$.
\\itemch Sau $16\\text{ ngày} = 2T$, độ phóng xạ giảm còn $\\dfrac{H_0}{2^2} = \\dfrac{H_0}{4}$.
\\end{itemchoice}}
\\end{ex}
%%@phan sa
\\begin{ex}%[12VL1V2-1]
Cần cung cấp nhiệt lượng bao nhiêu kilôjun ($\\mathrm{kJ}$) để làm nóng $2\\text{ kg}$ nhôm từ $20^\\circ\\text{C}$ lên $45^\\circ\\text{C}$? Biết nhiệt dung riêng của nhôm là $880\\text{ J/(kg}\\cdot\\text{K)}$.
\\shortans[oly]{44}
\\loigiai{$Q = mc\\Delta t = 2 \\cdot 880 \\cdot (45 - 20) = 44\\,000\\text{ J} = 44\\text{ kJ}$.}
\\end{ex}
\\begin{ex}%[12VL1V3-1]
Biết nhiệt nóng chảy riêng của nước đá ở $0^\\circ\\text{C}$ là $\\lambda = 3{,}34\\cdot 10^5\\text{ J/kg}$. Tính nhiệt lượng cần thiết (theo đơn vị $\\mathrm{kJ}$) để làm nóng chảy hoàn toàn $0{,}5\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$.
\\shortans[oly]{167}
\\loigiai{$Q = \\lambda m = 3{,}34\\cdot 10^5 \\cdot 0{,}5 = 167\\,000\\text{ J} = 167\\text{ kJ}$.}
\\end{ex}
\\begin{ex}%[12VL2V1-1]
Một bình kín chứa $2\\text{ mol}$ khí lí tưởng ở nhiệt độ $300\\text{ K}$ và áp suất $10^5\\text{ Pa}$. Lấy hằng số khí $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$. Thể tích của khối khí bằng bao nhiêu lít (làm tròn kết quả đến chữ số hàng phần mười)?
\\shortans[oly]{49,9}
\\loigiai{$V = \\dfrac{nRT}{p} = \\dfrac{2 \\cdot 8{,}31 \\cdot 300}{10^5} = 0{,}04986\\text{ m}^3 = 49{,}86\\text{ lít} \\approx 49{,}9\\text{ lít}$.}
\\end{ex}
\\begin{ex}%[12VL3V1-1]
Một khung dây phẳng gồm $100$ vòng, diện tích mỗi vòng là $20\\text{ cm}^2$, đặt vuông góc với các đường sức của một từ trường đều. Trong thời gian $0{,}2\\text{ s}$, cảm ứng từ giảm đều từ $0{,}6\\text{ T}$ về $0{,}1\\text{ T}$. Độ lớn suất điện động cảm ứng xuất hiện trong khung dây bằng bao nhiêu vôn ($\\mathrm{V}$)?
\\shortans[oly]{0,5}
\\loigiai{$e_c = N S \\left|\\dfrac{\\Delta B}{\\Delta t}\\right| = 100 \\cdot (20\\cdot 10^{-4}) \\cdot \\dfrac{0{,}6 - 0{,}1}{0{,}2} = 0{,}5\\text{ V}$.}
\\end{ex}
\\begin{ex}%[12VL3V3-1]
Đoạn dây dẫn thẳng dài $0{,}4\\text{ m}$ mang dòng điện $5\\text{ A}$ đặt trong từ trường đều $B = 0{,}6\\text{ T}$ và hợp với đường sức từ góc $30^\\circ$. Độ lớn lực từ tác dụng lên đoạn dây bằng bao nhiêu niutơn ($\\mathrm{N}$)?
\\shortans[oly]{0,6}
\\loigiai{$F = BI\\ell\\sin 30^\\circ = 0{,}6 \\cdot 5 \\cdot 0{,}4 \\cdot 0{,}5 = 0{,}6\\text{ N}$.}
\\end{ex}
\\begin{ex}%[12VL4V1-1]
Hạt nhân $^4_2\\mathrm{He}$ có độ hụt khối $\\Delta m = 0{,}0304\\text{ amu}$. Lấy $1\\text{ amu}\\cdot c^2 = 931{,}5\\text{ MeV}$. Năng lượng liên kết riêng của hạt nhân $^4_2\\mathrm{He}$ bằng bao nhiêu $\\mathrm{MeV/nucleon}$ (làm tròn kết quả đến chữ số hàng phần trăm)?
\\shortans[oly]{7,08}
\\loigiai{$E_{\\text{lk}} = \\Delta m\\cdot c^2 = 0{,}0304 \\cdot 931{,}5 = 28{,}3176\\text{ MeV} \\Rightarrow E_{\\text{lkr}} = \\dfrac{28{,}3176}{4} \\approx 7{,}08\\text{ MeV/nucleon}$.}
\\end{ex}
`,L=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"}));export{A,q as B,f as C,B as D,S as E,O as F,D as G,V as H,L as I,p as _,b as a,x as b,d as c,l as d,m as e,u as f,r as g,o as h,$ as i,a as j,e as k,g as l,c as m,i as n,h as o,t as p,n as q,s as r,v as s,y as t,T as u,k as v,_ as w,C as x,H as y,N as z};
