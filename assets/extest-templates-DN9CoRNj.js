const n=`\\documentclass[aspectratio=169,11pt]{beamer}
\\usepackage{iftex}
\\ifPDFTeX\\usepackage[utf8]{vietnam}\\fi
\\usepackage{amsmath,amssymb,tikz}
\\definecolor{chinh}{HTML}{4C1D95}
\\definecolor{phu}{HTML}{F59E0B}
\\usefonttheme{professionalfonts}
\\setbeamercolor{structure}{fg=chinh}
\\setbeamercolor{frametitle}{fg=white,bg=chinh}
\\setbeamercolor{block title}{fg=white,bg=chinh}
\\setbeamercolor{block body}{bg=chinh!6}
\\setbeamertemplate{navigation symbols}{}
\\setbeamertemplate{itemize item}{\\color{phu}$\\blacktriangleright$}
\\setbeamertemplate{frametitle}{%
  \\nointerlineskip\\begin{beamercolorbox}[wd=\\paperwidth,ht=4.2ex,dp=1.6ex,leftskip=1em]{frametitle}\\large\\bfseries\\insertframetitle\\end{beamercolorbox}%
  \\nointerlineskip{\\color{phu}\\rule{\\paperwidth}{2pt}}}
\\setbeamertemplate{footline}{\\hfill\\color{chinh}\\scriptsize\\insertframenumber/\\inserttotalframenumber\\hspace{1em}\\vspace{4pt}}
\\title{Cấp số nhân}
\\subtitle{Toán 11}
\\author{Giáo viên: Nguyễn Văn A}
\\institute{Trường THPT Nguyễn Hữu Cảnh}
\\begin{document}
{\\setbeamertemplate{footline}{}
\\begin{frame}[plain]
\\begin{tikzpicture}[remember picture,overlay]
\\fill[chinh] (current page.south west) rectangle (current page.north east);
\\foreach \\r/\\o in {4.2/0.08,3/0.1,1.8/0.14} \\fill[white,opacity=\\o] (current page.north east) circle (\\r);
\\fill[phu] ([yshift=-0.55cm,xshift=1.2cm]current page.west) rectangle ++(3.2,0.09);
\\node[anchor=west,white,font=\\fontsize{30}{34}\\selectfont\\bfseries] at ([yshift=0.5cm,xshift=1.1cm]current page.west) {\\inserttitle};
\\node[anchor=west,white,font=\\large] at ([yshift=-1.2cm,xshift=1.1cm]current page.west) {\\insertsubtitle\\ -- \\insertauthor};
\\node[anchor=west,white!80,font=\\small] at ([yshift=-2cm,xshift=1.1cm]current page.west) {\\insertinstitute};
\\end{tikzpicture}
\\end{frame}}
\\begin{frame}{Khởi động}
Một tờ giấy dày $0{,}1$ mm được gấp đôi liên tiếp.
\\begin{itemize}[<+->]
\\item Gấp $1$ lần, độ dày là $0{,}2$ mm.
\\item Gấp $2$ lần, độ dày là $0{,}4$ mm.
\\item Gấp $10$ lần, độ dày là bao nhiêu?
\\end{itemize}
\\end{frame}
\\begin{frame}{Định nghĩa}
\\begin{block}{Cấp số nhân}
Dãy số $(u_n)$ là cấp số nhân với công bội $q$ nếu $u_{n+1}=u_n\\cdot q$ với mọi $n\\ge1$.
\\end{block}
\\pause
\\begin{exampleblock}{Ví dụ}
$2,\\;6,\\;18,\\;54,\\ldots$ là cấp số nhân với $q=3$.
\\end{exampleblock}
\\end{frame}
\\begin{frame}{Công thức số hạng tổng quát}
\\[ \\boxed{u_n=u_1q^{n-1}} \\]
\\pause
\\begin{alertblock}{Chú ý}
Công thức đúng với $n\\ge2$ khi $q=0$.
\\end{alertblock}
\\end{frame}
\\end{document}
`,e=`\\documentclass[aspectratio=169,12pt]{beamer}
\\usepackage{iftex}
\\ifPDFTeX\\usepackage[utf8]{vietnam}\\fi
\\usepackage{amsmath,amssymb,tikz}
\\definecolor{nen}{HTML}{0F172A}
\\definecolor{vang}{HTML}{FBBF24}
\\definecolor{xanhla}{HTML}{34D399}
\\setbeamercolor{background canvas}{bg=nen}
\\setbeamercolor{normal text}{fg=white}
\\setbeamercolor{frametitle}{fg=vang}
\\setbeamertemplate{navigation symbols}{}
\\setbeamerfont{frametitle}{series=\\bfseries,size=\\large}
% \\cauhoi{A}{B}{C}{D}{chữ cái đúng}
\\newcommand{\\phuongan}[3]{%
\\tikz[baseline=(t.base)]{\\node[draw=white!60,rounded corners=4pt,inner sep=6pt,minimum width=6.6cm,anchor=west,align=left] (t) {\\textbf{\\color{vang}#1.} #2};%
\\only<2->{\\ifnum\\pdfstrcmpx{#1}{#3}=0 \\node[draw=xanhla,line width=1.6pt,rounded corners=4pt,fit=(t),inner sep=0pt]{};\\fi}}}
\\usetikzlibrary{fit}
\\ifPDFTeX\\let\\pdfstrcmpx\\pdfstrcmp\\else\\let\\pdfstrcmpx\\strcmp\\fi
\\newcommand{\\cauhoi}[5]{\\par\\bigskip
\\phuongan{A}{#1}{#5}\\hfill\\phuongan{B}{#2}{#5}\\par\\medskip
\\phuongan{C}{#3}{#5}\\hfill\\phuongan{D}{#4}{#5}\\par}
\\begin{document}
\\begin{frame}{Câu 1}
Hàm số $y=x^3-3x$ nghịch biến trên khoảng nào?
\\cauhoi{$(-\\infty;-1)$}{$(-1;1)$}{$(1;+\\infty)$}{$(0;3)$}{B}
\\onslide<3->{\\medskip{\\color{xanhla}\\textbf{Lời giải.}} $y'=3x^2-3<0\\Leftrightarrow -1<x<1$.}
\\end{frame}
\\begin{frame}{Câu 2}
Giá trị của $\\displaystyle\\int_0^1 2x\\,\\mathrm dx$ bằng
\\cauhoi{$1$}{$2$}{$0$}{$\\dfrac12$}{A}
\\onslide<3->{\\medskip{\\color{xanhla}\\textbf{Lời giải.}} $\\displaystyle\\int_0^1 2x\\,\\mathrm dx=x^2\\Big|_0^1=1$.}
\\end{frame}
\\end{document}
`,t=`\\documentclass[12pt,a4paper]{article}
\\usepackage[margin=0pt]{geometry}
\\usepackage{amsmath}
\\usepackage[do]{sangtex}
\\pagestyle{empty}
\\begin{document}
% Bìa 1: dùng sẵn lệnh \\sangbia
\\sangbia{Sở Giáo dục và Đào tạo}{Tuyển tập\\\\ đề thi thử}{Tốt nghiệp THPT môn Toán}{Nguyễn Văn A}{Trường THPT Nguyễn Hữu Cảnh -- 2027}
% Bìa 2: khung hoa văn
\\sangmau{ngoc}
\\begin{tikzpicture}[remember picture,overlay]
\\fill[sangnhat] (current page.south west) rectangle (current page.north east);
\\draw[sangdam,line width=3pt,rounded corners=14pt] ([shift={(1cm,1cm)}]current page.south west) rectangle ([shift={(-1cm,-1cm)}]current page.north east);
\\draw[sangvua,line width=0.8pt,rounded corners=10pt] ([shift={(1.3cm,1.3cm)}]current page.south west) rectangle ([shift={(-1.3cm,-1.3cm)}]current page.north east);
\\foreach \\i in {0,15,...,345} \\draw[sangvua!45] (current page.center) ++(\\i:3.2) circle (1.5);
\\fill[white] (current page.center) circle (3.4);
\\node[font=\\fontsize{54}{60}\\selectfont\\bfseries,sangdam] at (current page.center) {$\\displaystyle\\int$};
\\node[sangdam,font=\\fontsize{30}{38}\\selectfont\\bfseries,align=center] at ([yshift=-6cm]current page.north) {SỔ TAY\\\\ GIẢI TÍCH 12};
\\node[sangdam,font=\\Large] at ([yshift=4cm]current page.south) {Biên soạn: Nguyễn Văn A};
\\end{tikzpicture}\\mbox{}
\\end{document}
`,i=`\\documentclass[12pt,a4paper]{article}
\\usepackage[margin=1.7cm,top=2cm]{geometry}
\\usepackage{amsmath,amssymb,tikz,tkz-tab}
\\usepackage[loigiai]{ex_test}
\\usepackage[tim]{sangtex}
\\usepackage{sangtoan}
\\newtheorem{vd}{Ví dụ}
\\newtheorem{bt}{Bài}
\\sangdautrang{Chuyên đề bồi dưỡng}{Cực trị hàm số}
\\begin{document}
\\sangtieude{Chuyên đề Toán 12}{Cực trị của hàm số}
\\sangmuc{Kiến thức trọng tâm}
\\begin{sangdinhnghia}[Điểm cực đại]
Điểm $x_0$ là điểm cực đại của $f$ nếu tồn tại khoảng $(a;b)\\ni x_0$ sao cho $f(x)<f(x_0)$ với mọi $x\\in(a;b)\\setminus\\{x_0\\}$.
\\end{sangdinhnghia}
\\begin{sangchuy}
Điều kiện $f'(x_0)=0$ chỉ là điều kiện cần, không phải điều kiện đủ.
\\end{sangchuy}
\\sangmuc{Ví dụ mẫu}
\\begin{vd}
\\immini[thm]{Tìm cực trị của hàm số $y=x^3-3x$.}{%
\\begin{tikzpicture}[>=stealth,scale=0.65]
\\draw[->] (-2.4,0)--(2.6,0) node[below]{$x$};
\\draw[->] (0,-2.8)--(0,3) node[left]{$y$};
\\draw[sangvua,very thick,smooth,domain=-2.05:2.05] plot (\\x,{(\\x)^3-3*\\x});
\\draw[dashed] (-1,0) node[below]{$-1$}|-(0,2) node[right]{$2$};
\\draw[dashed] (1,0) node[above]{$1$}|-(0,-2) node[left]{$-2$};
\\end{tikzpicture}}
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
\\sangmuc{Bài tập tự luyện}
\\begin{bt}
Tìm $m$ để hàm số $y=x^3-3mx+1$ có hai điểm cực trị.
\\loigiai{$y'=3x^2-3m$ có hai nghiệm phân biệt khi và chỉ khi $m>0$.}
\\end{bt}
\\end{document}
`,a=`\\documentclass[12pt,a4paper]{article}
\\usepackage[margin=1.7cm,top=2cm]{geometry}
\\usepackage{amsmath,amssymb,tikz,tkz-tab}
\\usepackage[loigiai]{ex_test}
\\usepackage[xanh]{sangtex}
\\usepackage{sangtoan}
\\newtheorem{bt}{Bài}
\\sangdautrang{Đề cương ôn tập cuối kỳ I}{Toán 12}
\\renewcommand{\\contentsname}{Nội dung}
\\begin{document}
\\sangtieude{Trường THPT Nguyễn Hữu Cảnh -- Tổ Toán}{Đề cương ôn tập cuối học kỳ I\\\\ Toán 12}
\\tableofcontents
\\section{Ứng dụng đạo hàm}
\\subsection{Tóm tắt lí thuyết}
\\begin{sangdinhli}[Dấu đạo hàm]
Cho $y=f(x)$ có đạo hàm trên khoảng $K$. Nếu $f'(x)>0$ với mọi $x\\in K$ thì hàm số đồng biến trên $K$.
\\end{sangdinhli}
\\begin{sangphuongphap}[Xét tính đơn điệu]
Tìm tập xác định; tính $f'(x)$ và tìm nghiệm; lập bảng biến thiên; kết luận.
\\end{sangphuongphap}
\\subsection{Bài tập trắc nghiệm}
\\begin{ex}%[2D1N1-2]
Hàm số $y=x^3+3x$ đồng biến trên
\\choice{\\True $\\R$}{$(0;+\\infty)$ nhưng nghịch biến trên $(-\\infty;0)$}{$(-1;1)$ và nghịch biến ngoài khoảng đó}{không khoảng nào}
\\loigiai{$y'=3x^2+3>0$ với mọi $x$.}
\\end{ex}
\\subsection{Bài tập tự luận}
\\begin{bt}%[2D1H3-1]
Tìm giá trị lớn nhất, nhỏ nhất của $y=x^3-3x+2$ trên $[0;2]$.
\\loigiai{$y(0)=2$, $y(1)=0$, $y(2)=4$ nên $\\max y=4$, $\\min y=0$.}
\\end{bt}
\\section{Nguyên hàm và tích phân}
\\begin{sangghinho}[Công thức cần nhớ]
$\\displaystyle\\int x^\\alpha\\dx=\\dfrac{x^{\\alpha+1}}{\\alpha+1}+C\\ (\\alpha\\ne-1)$,\\qquad $\\displaystyle\\int\\dfrac{\\dx}{x}=\\ln|x|+C$.
\\end{sangghinho}
\\begin{bt}%[2D4H2-1]
Tính $I=\\tich{1}{2}\\left(2x+\\dfrac1x\\right)\\dx$.
\\loigiai{$I=\\left(x^2+\\ln x\\right)\\Big|_1^2=3+\\ln2$.}
\\end{bt}
\\end{document}
`,c=`\\documentclass[12pt,a4paper]{article}
\\usepackage{amsmath,amssymb,tikz,multicol}
\\usepackage[top=1.5cm,bottom=1.7cm,left=1.7cm,right=1.5cm]{geometry}
\\usepackage[dethi]{ex_test}   % đổi [dethi] ↔ [loigiai] để ẩn/hiện hướng dẫn chấm
\\usepackage[do]{sangtex}
\\newtheorem{bt}{Câu}
\\hidedapso
\\sangkieuloigiai{nhan}
\\begin{document}
% ---------- Khai báo thông tin đề ----------
\\sangkhaibao{SỞ GIÁO DỤC VÀ ĐÀO TẠO}{TRƯỜNG THPT NGUYỄN HỮU CẢNH}{ĐỀ THI THỬ TỐT NGHIỆP THPT -- NĂM HỌC 2026--2027}{NGỮ VĂN}{120 phút}{}
\\sangviettat{NHC}
\\sangchantrang{}
\\sangdauthi{hoavan}   % kiểu khác: chuan khung dai logo bang gon hoavan diem

\\sangphan{I}{ĐỌC HIỂU (4,0 điểm)}{Đọc văn bản sau và thực hiện các yêu cầu bên dưới.}
\\begin{sangghinho}[Ngữ liệu đọc hiểu]
\\textit{\`\`Có những con đường không hiện ra trên bản đồ mà chỉ thành hình dưới bước chân người bền bỉ. Khi ta còn trẻ, ta thường mong mình đi thật nhanh để sớm chạm tới một đỉnh núi nào đó, nhưng năm tháng rồi sẽ dạy ta rằng: giá trị của hành trình không chỉ nằm ở đích đến, mà còn nằm ở cách ta lắng nghe gió trên từng con dốc, cách ta đỡ lấy một người đồng hành vấp ngã và cách ta giữ cho lòng mình không chai sạn trước những đổi thay của đời sống.\\\\[4pt]
Biết dừng lại đúng lúc để nhìn sâu vào bên trong, biết đi tiếp khi phía trước còn nhiều sương mù -- đó mới là bản lĩnh của người làm chủ cuộc đời mình.''}
\\par\\hfill\\small\\textit{(Trích sổ tay tản văn \`\`Những mùa đi qua'' -- Tư liệu minh hoạ)}
\\end{sangghinho}

\\setcounter{bt}{0}
\\begin{bt}%[12NV1N1-1]
\\textit{(0,5 điểm)} Xác định phương thức biểu đạt chính của văn bản trên.
\\loigiai{Phương thức biểu đạt chính của văn bản là \\textbf{nghị luận} (kết hợp yếu tố biểu cảm).}
\\end{bt}

\\begin{bt}%[12NV1N2-1]
\\textit{(0,5 điểm)} Theo tác giả, giá trị của hành trình không chỉ nằm ở đích đến mà còn nằm ở những điều gì?
\\loigiai{Theo tác giả, giá trị của hành trình còn nằm ở: cách ta lắng nghe gió trên từng con dốc, cách ta đỡ lấy một người đồng hành vấp ngã và cách ta giữ cho lòng mình không chai sạn trước những đổi thay của đời sống.}
\\end{bt}

\\begin{bt}%[12NV1H1-1]
\\textit{(1,0 điểm)} Phân tích tác dụng của biện pháp tu từ điệp cấu trúc trong câu văn: \\textit{\`\`\\ldots nằm ở cách ta lắng nghe gió trên từng con dốc, cách ta đỡ lấy một người đồng hành vấp ngã và cách ta giữ cho lòng mình không chai sạn trước những đổi thay của đời sống.''}
\\loigiai{
\\begin{itemize}
\\item Chỉ rõ điệp cấu trúc: lặp lại cụm từ \\textit{\`\`cách ta\\ldots''} ba lần liên tiếp.
\\item Tác dụng nghệ thuật: tạo nhịp điệu hài hoà, cân đối, giàu tính nhạc và sức thuyết phục cho lời văn.
\\item Tác dụng nội dung: nhấn mạnh thái độ sống tích cực, giàu lòng trắc ẩn và sự nhạy cảm tâm hồn mới làm nên ý nghĩa đích thực của mỗi chặng đường đời.
\\end{itemize}}
\\end{bt}

\\begin{bt}%[12NV1H2-1]
\\textit{(1,0 điểm)} Anh/Chị hiểu như thế nào về ý nghĩa của câu văn: \\textit{\`\`Có những con đường không hiện ra trên bản đồ mà chỉ thành hình dưới bước chân người bền bỉ''}?
\\loigiai{Câu văn sử dụng hình ảnh ẩn dụ để khẳng định: trong cuộc sống có nhiều cơ hội, hướng đi mới không có sẵn khuôn mẫu; chỉ những người dám dấn thân, kiên trì vượt khó và bền bỉ hành động mới tự mở ra con đường thành công cho riêng mình.}
\\end{bt}

\\begin{bt}%[12NV1V1-1]
\\textit{(1,0 điểm)} Từ thông điệp \\textit{\`\`biết dừng lại đúng lúc để nhìn sâu vào bên trong, biết đi tiếp khi phía trước còn nhiều sương mù''}, anh/chị rút ra bài học gì cho bản thân trong bối cảnh cuộc sống hiện đại nhiều áp lực? (Trình bày khoảng 5--7 dòng).
\\loigiai{Thí sinh trình bày suy nghĩ chân thành, thuyết phục; có thể nêu bài học về việc cân bằng giữa nỗ lực tiến lên và khoảng lặng tự chiêm nghiệm, giữ vững bản lĩnh trước khó khăn và không đánh mất giá trị cốt lõi của bản thân.}
\\end{bt}

\\sangphan{II}{VIẾT (6,0 điểm)}{Thí sinh thực hiện đầy đủ cả hai câu dưới đây.}
\\setcounter{bt}{0}
\\begin{bt}%[12NV2V1-1]
\\textit{(2,0 điểm)} Viết đoạn văn nghị luận (khoảng 200 chữ) trình bày cảm nhận của anh/chị về vẻ đẹp của giọng điệu triết lí giàu chất trữ tình trong đoạn văn bản ở phần Đọc hiểu.
\\loigiai{
\\begin{itemize}
\\item \\textbf{Hình thức (0,5 điểm):} Đảm bảo cấu trúc một đoạn văn nghị luận khoảng 200 chữ, diễn đạt mạch lạc, chuẩn chính tả.
\\item \\textbf{Nội dung (1,5 điểm):} Làm rõ giọng điệu nhẹ nhàng, chiêm nghiệm mà sâu sắc; sự kết hợp giữa hình ảnh giàu sức gợi (\\textit{đỉnh núi, con dốc, sương mù}) với câu văn điệp cấu trúc giàu nhịp điệu, giúp triết lí sống đi vào lòng người một cách tự nhiên.
\\end{itemize}}
\\end{bt}

\\begin{bt}%[12NV2C1-1]
\\textit{(4,0 điểm)} Từ gợi dẫn của văn bản ở phần Đọc hiểu, hãy viết một bài văn nghị luận (khoảng 600 chữ) bàn về vấn đề: \\textbf{Tuổi trẻ với bản lĩnh bước tiếp giữa những bất định của thời đại mới.}
\\loigiai{
\\begin{itemize}
\\item \\textbf{Mở bài (0,5 điểm):} Giới thiệu vấn đề nghị luận một cách tự nhiên, nêu rõ quan điểm cá nhân.
\\item \\textbf{Giải thích (0,5 điểm):} Làm rõ \`\`bất định của thời đại mới'' (biến động công nghệ, nghề nghiệp, thử thách toàn cầu) và \`\`bản lĩnh bước tiếp'' (tinh thần chủ động, kiên cường, thích ứng sáng tạo).
\\item \\textbf{Bàn luận \\& dẫn chứng (2,0 điểm):} Phân tích vai trò của bản lĩnh đối với người trẻ; đưa dẫn chứng thực tế tiêu biểu; mở rộng phê phán lối sống buông xuôi hoặc chạy theo đám đông thiếu suy xét.
\\item \\textbf{Bài học nhận thức và hành động -- Kết bài (1,0 điểm):} Đề xuất hành động thiết thực (tự học suốt đời, rèn kĩ năng số, giữ vững đạo đức và lòng nhân ái) và khái quát thông điệp.
\\end{itemize}}
\\end{bt}

\\sanghet
\\end{document}
`,o=`\\documentclass[12pt,a4paper]{article}
\\usepackage{amsmath,amssymb,tikz,multicol}
\\usepackage[top=1.4cm,bottom=1.7cm,left=1.6cm,right=1.5cm]{geometry}
\\usepackage[dethi]{ex_test}   % đổi [dethi] ↔ [loigiai] để ẩn/hiện lời giải
\\usepackage[bien]{sangtex}
\\hidedapso
\\sangkhungnoi{huyhieu}
\\sangkieuloigiai{nhan}
\\begin{document}
% ---------- Khai báo thông tin đề ----------
\\sangkhaibao{SỞ GIÁO DỤC VÀ ĐÀO TẠO}{TRƯỜNG THPT NGUYỄN HỮU CẢNH}{ĐỀ THI THỬ TỐT NGHIỆP THPT -- NĂM HỌC 2026--2027}{TIẾNG ANH}{50 phút}{1101}
\\sangviettat{NHC}
\\sangchannoi{1101}
\\sangdauthi{kimcuong}   % kiểu khác: chuan khung dai logo bang gon hoavan diem song kimcuong

\\setcounter{ex}{0}
\\Opensolutionfile{ans}[ans-en]

\\noindent\\textbf{\\textit{Read the following advertisement and mark the letter A, B, C, or D on your answer sheet to indicate the option that best fits each of the numbered blanks from 1 to 4.}}
\\begin{sangghinho}[GREEN CAMPUS VOLUNTEER WEEK 2027]
Are you looking for a meaningful way to spend your weekend while protecting the environment? Join our \\textbf{(1)} \\underline{\\hspace{1.2cm}} campaign organised by the Youth Union! Volunteers will take part in planting native trees, sorting recyclable waste, and attending workshops \\textbf{(2)} \\underline{\\hspace{1.2cm}} by environmental experts. Participants are encouraged \\textbf{(3)} \\underline{\\hspace{1.2cm}} reusable water bottles instead of single-use plastics. Don't miss this chance to \\textbf{(4)} \\underline{\\hspace{1.2cm}} a real difference in our school community!
\\end{sangghinho}

\\begin{ex}%[12TA1N1-1]
Choose the best option for blank \\textbf{(1)} in the advertisement above.
\\boncot
{inspire}
{\\True inspiring}
{inspired}
{inspiration}
\\loigiai{Trước danh từ \\textit{campaign} cần một tính từ chủ động mô tả tính chất truyền cảm hứng: \\textit{inspiring campaign}.}
\\end{ex}
\\begin{ex}%[12TA1H1-1]
Choose the best option for blank \\textbf{(2)} in the advertisement above.
\\boncot
{hosting}
{host}
{\\True hosted}
{which hosted}
\\loigiai{Rút gọn mệnh đề quan hệ bị động (\\textit{which are hosted by\\ldots}) dùng quá khứ phân từ \\textit{hosted}.}
\\end{ex}
\\begin{ex}%[12TA1N2-1]
Choose the best option for blank \\textbf{(3)} in the advertisement above.
\\boncot
{bring}
{bringing}
{\\True to bring}
{brought}
\\loigiai{Cấu trúc bị động \\textit{be encouraged to + V}: được khuyến khích làm gì.}
\\end{ex}
\\begin{ex}%[12TA1H2-1]
Choose the best option for blank \\textbf{(4)} in the advertisement above.
\\boncot
{do}
{\\True make}
{take}
{give}
\\loigiai{Cụm từ cố định (collocation): \\textit{make a difference} (tạo nên sự khác biệt).}
\\end{ex}

\\medskip
\\noindent\\textbf{\\textit{Read the following leaflet and mark the letter A, B, C, or D on your answer sheet to indicate the option that best fits each of the numbered blanks from 5 to 8.}}
\\begin{sangghinho}[STAY SAFE ONLINE: TIPS FOR HIGH SCHOOL STUDENTS]
\\begin{itemize}
\\item \\textbf{Protect your accounts:} Always create strong passwords and never share them with \\textbf{(5)} \\underline{\\hspace{1.1cm}} people, even close friends.
\\item \\textbf{Check before you click:} If you \\textbf{(6)} \\underline{\\hspace{1.1cm}} a suspicious link in an email, delete it immediately instead of opening it.
\\item \\textbf{Verify information:} \\textbf{(7)} \\underline{\\hspace{1.1cm}} spreading rumours online, check whether the news comes from a reliable source.
\\item \\textbf{Balance your screen time:} Spending a large \\textbf{(8)} \\underline{\\hspace{1.1cm}} of time scrolling social media can affect your sleep and concentration.
\\end{itemize}
\\end{sangghinho}

\\begin{ex}%[12TA2N1-1]
Choose the best option for blank \\textbf{(5)} in the leaflet above.
\\boncot
{another}
{\\True other}
{the others}
{others}
\\loigiai{Trước danh từ đếm được số nhiều \\textit{people} dùng lượng từ \\textit{other}.}
\\end{ex}
\\begin{ex}%[12TA2H1-1]
Choose the best option for blank \\textbf{(6)} in the leaflet above.
\\boncot
{\\True come across}
{put off}
{give up}
{look after}
\\loigiai{Cụm động từ \\textit{come across} nghĩa là tình cờ bắt gặp (một đường link đáng ngờ).}
\\end{ex}
\\begin{ex}%[12TA2H2-1]
Choose the best option for blank \\textbf{(7)} in the leaflet above.
\\boncot
{Because of}
{\\True Instead of}
{In spite of}
{Thanks to}
\\loigiai{\\textit{Instead of + V-ing} (thay vì lan truyền tin đồn trên mạng, hãy kiểm chứng nguồn tin).}
\\end{ex}
\\begin{ex}%[12TA2N2-1]
Choose the best option for blank \\textbf{(8)} in the leaflet above.
\\boncot
{number}
{many}
{\\True amount}
{few}
\\loigiai{Danh từ \\textit{time} không đếm được nên đi với cụm \\textit{a large amount of time}.}
\\end{ex}

\\medskip
\\noindent\\textbf{\\textit{Mark the letter A, B, C, or D on your answer sheet to indicate the best arrangement of utterances or sentences to make a meaningful exchange or text in each of the following questions from 9 to 11.}}

\\begin{ex}%[12TA3H1-1]
Arrange the following utterances to make a meaningful conversation:\\\\
\\textbf{a.} Minh: Thanks! I've been practising speaking English for 20 minutes every evening.\\\\
\\textbf{b.} Lan: Wow, your pronunciation has improved so much this semester, Minh!\\\\
\\textbf{c.} Lan: That's a great habit. Maybe I should try doing the same.
\\boncot
{a--b--c}
{\\True b--a--c}
{b--c--a}
{c--a--b}
\\loigiai{Trình tự hội thoại tự nhiên: Lan khen Minh (b) $\\to$ Minh cảm ơn và chia sẻ bí quyết (a) $\\to$ Lan hưởng ứng (c).}
\\end{ex}
\\begin{ex}%[12TA3H2-1]
Arrange the following sentences to make a meaningful invitation email:\\\\
Hi Nam,\\\\
\\textbf{a.} The workshop will take place in the school hall at 8:30 a.m. this Saturday.\\\\
\\textbf{b.} I'm writing to invite you to join our Robotics Club open workshop.\\\\
\\textbf{c.} Let me know by Friday if you can come so I can save you a seat.\\\\
\\textbf{d.} You will have a chance to build and program a mini line-following robot.\\\\
Best regards, Huy
\\boncot
{a--b--d--c}
{b--c--a--d}
{\\True b--a--d--c}
{d--b--a--c}
\\loigiai{Mở đầu nêu mục đích viết thư (b) $\\to$ thời gian, địa điểm (a) $\\to$ nội dung hoạt động (d) $\\to$ lời nhắn phản hồi cuối thư (c).}
\\end{ex}
\\begin{ex}%[12TA3V1-1]
Arrange the following sentences to make a coherent paragraph about reading habits:\\\\
\\textbf{a.} Furthermore, reading regularly strengthens concentration and reduces daily stress.\\\\
\\textbf{b.} Developing a daily reading habit brings remarkable benefits to high school students.\\\\
\\textbf{c.} First of all, books expand vocabulary and deepen our understanding of the world.\\\\
\\textbf{d.} Therefore, spending even fifteen minutes a day with a good book is a worthwhile investment.
\\boncot
{b--a--c--d}
{c--b--a--d}
{\\True b--c--a--d}
{b--c--d--a}
\\loigiai{Câu chủ đề (b) $\\to$ luận điểm thứ nhất \\textit{First of all} (c) $\\to$ luận điểm bổ sung \\textit{Furthermore} (a) $\\to$ câu kết luận \\textit{Therefore} (d).}
\\end{ex}

\\medskip
\\noindent\\textbf{\\textit{Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the option that best fits each of the numbered blanks from 12 to 15.}}
\\begin{sangghinho}[ARTIFICIAL INTELLIGENCE IN MODERN EDUCATION]
Artificial intelligence (AI) is rapidly transforming the way students learn across the globe. Adaptive learning platforms, \\textbf{(12)} \\underline{\\hspace{1.2cm}}, allow learners to progress at their own pace. When students struggle with a difficult maths or science concept, smart tutoring systems can instantly provide step-by-step hints. \\textbf{(13)} \\underline{\\hspace{1.2cm}}, teachers can save hours on routine grading and focus more on mentoring. However, education specialists warn that \\textbf{(14)} \\underline{\\hspace{1.2cm}}. Consequently, schools should guide students to use AI responsibly as a learning assistant \\textbf{(15)} \\underline{\\hspace{1.2cm}}.
\\end{sangghinho}

\\begin{ex}%[12TA4H1-1]
Choose the best option for blank \\textbf{(12)} in the passage above.
\\motcot
{\\True which analyse individual strengths and weaknesses}
{that analysing individual strengths and weaknesses}
{what analyse individual strengths and weaknesses}
{analysed individual strengths and weaknesses}
\\loigiai{Mệnh đề quan hệ không xác định sau dấu phẩy dùng đại từ \\textit{which} làm chủ ngữ cho động từ số nhiều \\textit{analyse}.}
\\end{ex}
\\begin{ex}%[12TA4H2-1]
Choose the best option for blank \\textbf{(13)} in the passage above.
\\motcot
{Although automated tools are used wisely}
{\\True Because automated tools handle repetitive tasks}
{Unless teachers refuse to adopt technology}
{Despite automated tools handling repetitive tasks}
\\loigiai{Mệnh đề chỉ nguyên nhân -- kết quả phù hợp ngữ cảnh: vì công cụ tự động xử lí các tác vụ lặp lại nên giáo viên tiết kiệm được thời gian chấm bài.}
\\end{ex}
\\begin{ex}%[12TA4V1-1]
Choose the best option for blank \\textbf{(14)} in the passage above.
\\motcot
{students who read more books always fail their exams}
{\\True over-reliance on AI may weaken critical thinking skills}
{schools have banned all computers from every classroom}
{human teachers are no longer needed in modern society}
\\loigiai{Từ nối tương phản \\textit{However} báo hiệu mặt trái: sự phụ thuộc quá mức vào AI có thể làm suy giảm kĩ năng tư duy phản biện.}
\\end{ex}
\\begin{ex}%[12TA4H3-1]
Choose the best option for blank \\textbf{(15)} in the passage above.
\\motcot
{so that they stop thinking for themselves}
{in order to copy essays without understanding}
{\\True rather than letting it replace independent thought}
{instead of improving their creativity and curiosity}
\\loigiai{Cấu trúc song song \\textit{as a learning assistant rather than letting it replace independent thought} (như trợ lí học tập thay vì để nó thay thế tư duy độc lập).}
\\end{ex}

\\medskip
\\noindent\\textbf{\\textit{Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the best answer to each of the following questions from 16 to 20.}}
\\begin{sangghinho}[URBAN GREEN SPACES AND WELL-BEING]
As cities expand at an unprecedented rate, urban green spaces such as public parks, community gardens, and tree-lined avenues have become more vital than ever. Beyond making neighbourhoods visually attractive, trees act as natural air filters by absorbing carbon dioxide and trapping fine dust particles. During hot summer months, shaded parks can lower surrounding air temperatures by up to three degrees Celsius, reducing the \`\`urban heat island'' effect.\\\\[4pt]
Equally important are the mental health benefits that nature brings to city residents. Research consistently shows that spending just twenty minutes walking in a green park can significantly lower stress hormones and improve mood. Moreover, parks serve as inclusive social hubs where people of all ages can exercise, meet neighbours, and strengthen community bonds. Urban planners therefore argue that investing in green infrastructure is not a luxury, but an essential foundation for healthy and resilient cities.
\\end{sangghinho}

\\begin{ex}%[12TA5H1-1]
What is the main idea of the passage?
\\motcot
{The history of public parks in ancient European cities}
{\\True The environmental, mental, and social benefits of urban green spaces}
{Why trees cannot survive in crowded modern neighbourhoods}
{The financial cost of building new shopping centres in cities}
\\loigiai{Đoạn 1 nêu lợi ích môi trường (lọc khí, hạ nhiệt), đoạn 2 nêu lợi ích tinh thần và gắn kết cộng đồng của không gian xanh đô thị.}
\\end{ex}
\\begin{ex}%[12TA5N1-1]
According to paragraph 1, how do shaded parks help cities during hot summer months?
\\motcot
{They increase electricity consumption in office buildings.}
{\\True They lower surrounding air temperatures and reduce the urban heat island effect.}
{They completely replace the need for public transportation.}
{They stop rainfall from reaching underground water sources.}
\\loigiai{Thông tin ở cuối đoạn 1: \\textit{\`\`shaded parks can lower surrounding air temperatures by up to three degrees Celsius, reducing the urban heat island effect.''}}
\\end{ex}
\\begin{ex}%[12TA5H2-1]
The word \\textbf{vital} in paragraph 1 is closest in meaning to
\\boncot
{optional}
{temporary}
{\\True essential}
{ordinary}
\\loigiai{\\textit{vital} = thiết yếu, sống còn, đồng nghĩa gần nhất với \\textit{essential}.}
\\end{ex}
\\begin{ex}%[12TA5H3-1]
Which of the following is NOT mentioned as a benefit of urban parks in paragraph 2?
\\motcot
{Lowering stress hormones}
{Improving residents' mood}
{Providing a place for people of all ages to exercise}
{\\True Offering free housing for young urban planners}
\\loigiai{Đoạn 2 đề cập giảm hormone căng thẳng, cải thiện tâm trạng và là nơi tập thể dục/giao lưu, không nhắc đến cung cấp nhà ở miễn phí.}
\\end{ex}
\\begin{ex}%[12TA5V1-1]
What can be inferred from the final sentence of the passage?
\\motcot
{Only wealthy countries should build parks in their capitals.}
{\\True Cities should prioritise green spaces as a core part of sustainable urban planning.}
{Public parks are less useful than highways in modern cities.}
{Residents rarely visit community gardens on weekends.}
\\loigiai{Câu cuối nhấn mạnh đầu tư hạ tầng xanh không phải sự xa xỉ mà là nền tảng thiết yếu cho đô thị khoẻ mạnh, bền vững.}
\\end{ex}

\\Closesolutionfile{ans}
\\sanghet
% Bảng đáp án: đổi [dethi] thành [loigiai] rồi bỏ dấu % ở các dòng dưới.
% \\newpage\\centerline{\\bfseries BẢNG ĐÁP ÁN -- MÃ ĐỀ 1101}\\medskip
% \\inputansbox[1]{10}{ans-en}
\\end{document}
`,h=`\\documentclass[14pt,a4paper,landscape]{extarticle}
\\usepackage[margin=0pt]{geometry}
\\usepackage{amsmath}
\\usepackage[do]{sangtex}
\\pagestyle{empty}
% Thêm học sinh vào danh sách, mỗi em một trang: Tên/Lớp/Thành tích
\\def\\danhsach{Nguyễn Thị Minh Anh/12A1/Giải Nhất kỳ thi Toán cấp trường,
Trần Quốc Bảo/12A2/Tiến bộ vượt bậc trong học tập}
\\definecolor{vangdong}{HTML}{B8860B}
\\newcommand{\\giaykhen}[3]{%
\\begin{tikzpicture}[remember picture,overlay]
\\fill[yellow!4] (current page.south west) rectangle (current page.north east);
\\draw[vangdong,line width=6pt] ([shift={(0.9cm,0.9cm)}]current page.south west) rectangle ([shift={(-0.9cm,-0.9cm)}]current page.north east);
\\draw[sangdam,line width=1.4pt] ([shift={(1.35cm,1.35cm)}]current page.south west) rectangle ([shift={(-1.35cm,-1.35cm)}]current page.north east);
\\foreach \\c/\\a in {south west/0,south east/90,north east/180,north west/270}{
  \\begin{scope}[shift={(current page.\\c)},rotate=\\a]
  \\foreach \\r in {0.5,0.9,1.3} \\draw[vangdong,line width=0.8pt] (1.35,1.35+\\r) arc (90:0:\\r);
  \\end{scope}}
\\node[font=\\large\\bfseries] at ([yshift=-3cm]current page.north) {TRƯỜNG THPT NGUYỄN HỮU CẢNH};
\\node[sangvua,font=\\fontsize{52}{60}\\selectfont\\bfseries] at ([yshift=-5.4cm]current page.north) {GIẤY KHEN};
\\node[font=\\Large] at ([yshift=-7.6cm]current page.north) {Hiệu trưởng khen tặng em};
\\node[sangdam,font=\\fontsize{30}{36}\\selectfont\\bfseries] at ([yshift=-9.6cm]current page.north) {#1};
\\node[font=\\Large] at ([yshift=-11.4cm]current page.north) {Học sinh lớp #2};
\\node[font=\\Large\\itshape] at ([yshift=-12.9cm]current page.north) {Đã đạt: #3};
\\node[font=\\large,align=center] at ([shift={(-7cm,3.9cm)}]current page.south east) {\\textit{Ngày \\ldots\\ tháng \\ldots\\ năm 20\\ldots}\\\\ \\textbf{HIỆU TRƯỞNG}};
\\end{tikzpicture}\\mbox{}\\clearpage}
\\begin{document}
\\foreach \\ten/\\lop/\\tt in \\danhsach {\\giaykhen{\\ten}{\\lop}{\\tt}}
\\end{document}
`,s=`\\documentclass[12pt,a4paper]{article}
\\usepackage{amsmath,amssymb,tikz,tkz-tab}
\\usepackage[margin=1.6cm]{geometry}
\\usepackage[dethi]{ex_test}
\\usepackage[xanh]{sangtex}
\\usepackage{sangtoan}
\\newtheorem{bt}{Bài}
\\hidedapso
\\sangchantrang{101}
\\begin{document}
\\sangdaude{SỞ GIÁO DỤC VÀ ĐÀO TẠO}{TRƯỜNG THPT NGUYỄN HỮU CẢNH}{KIỂM TRA GIỮA HỌC KỲ I -- NĂM HỌC 2026--2027}{TOÁN 11}{90 phút}{101}
\\sangkhungdiem

\\sangphan{I}{Trắc nghiệm nhiều lựa chọn (3,0 điểm).}{}
\\setcounter{ex}{0}
\\begin{ex}%[1D1N1-1]
Đổi số đo góc $60^\\circ$ sang radian ta được
\\choice{\\True $\\dfrac{\\pi}{3}$}{$\\dfrac{\\pi}{6}$}{$\\dfrac{\\pi}{4}$}{$\\dfrac{\\pi}{2}$}
\\end{ex}
\\begin{ex}%[1D2N2-1]
Cấp số cộng $(u_n)$ có $u_1=2$, công sai $d=3$. Số hạng $u_5$ bằng
\\choice{$17$}{\\True $14$}{$11$}{$162$}
\\end{ex}

\\sangphan{II}{Trắc nghiệm đúng sai (2,0 điểm).}{}
\\setcounter{ex}{0}
\\begin{ex}%[1D1H4-1]
Cho phương trình $\\sin x=\\dfrac12$.
\\choiceTF[t]
{\\True $x=\\dfrac{\\pi}{6}$ là một nghiệm}
{Phương trình vô nghiệm trên $(0;\\pi)$}
{\\True Phương trình có hai nghiệm trên $[0;2\\pi]$}
{Tổng hai nghiệm đó bằng $2\\pi$}
\\end{ex}

\\sangphan{III}{Trả lời ngắn (2,0 điểm).}{}
\\setcounter{ex}{0}
\\begin{ex}%[1D2V2-3]
Một rạp hát có $20$ hàng ghế, hàng đầu có $15$ ghế, mỗi hàng sau nhiều hơn hàng trước $2$ ghế. Rạp có tất cả bao nhiêu ghế?
\\shortans[oly]{680}
\\end{ex}

\\sangphan{IV}{Tự luận (3,0 điểm).}{}
\\begin{bt}%[1D1H4-1]
(1,5 điểm) Giải phương trình $2\\cos x-\\sqrt3=0$.
\\end{bt}
\\begin{bt}%[1H4H1-1]
(1,5 điểm) Cho hình chóp $S.ABCD$ đáy là hình bình hành. Tìm giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$.
\\end{bt}
\\sanghet
\\end{document}
`,g=`\\documentclass[12pt,a4paper]{article}
\\usepackage{amsmath,amssymb,tikz}
\\usepackage[margin=2cm]{geometry}
\\usepackage[dethi]{ex_test}
\\usepackage[den]{sangtex}
\\usepackage{sangtoan}
\\newtheorem{bt}{Câu}
\\hidedapso
\\sangchantrang{}
\\begin{document}
\\sangdaude{SỞ GIÁO DỤC VÀ ĐÀO TẠO}{ĐỀ CHÍNH THỨC}{KỲ THI CHỌN HỌC SINH GIỎI CẤP TỈNH -- NĂM HỌC 2026--2027}{TOÁN 12}{180 phút}{}
\\begin{bt}
\\textit{(4,0 điểm)} Cho hàm số $y=x^3-3mx^2+3(m^2-1)x$ với $m$ là tham số. Tìm $m$ để hàm số đồng biến trên khoảng $(2;+\\infty)$.
\\end{bt}
\\begin{bt}
\\textit{(4,0 điểm)} Giải hệ phương trình $\\heva{&x^3-y^3=3(x-y)+2\\\\&x^2+y^2=5}$ với $x,y\\in\\R$.
\\end{bt}
\\begin{bt}
\\textit{(4,0 điểm)} Chọn ngẫu nhiên $3$ số phân biệt từ tập $\\{1;2;\\ldots;100\\}$. Tính xác suất để ba số đó lập thành một cấp số cộng.
\\end{bt}
\\begin{bt}
\\textit{(5,0 điểm)} Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$, $SA\\vuong(ABCD)$ và $SA=a\\sqrt2$.
\\begin{enumEX}[a)]{1}
\\item Chứng minh $BD\\vuong(SAC)$.
\\item Tính khoảng cách giữa hai đường thẳng $SC$ và $BD$.
\\end{enumEX}
\\end{bt}
\\begin{bt}
\\textit{(3,0 điểm)} Cho $a,b,c>0$ thỏa mãn $a+b+c=3$. Chứng minh $\\dfrac{a}{b^2+1}+\\dfrac{b}{c^2+1}+\\dfrac{c}{a^2+1}\\ge\\dfrac32$.
\\end{bt}
\\sanghet
\\end{document}
`,r=`\\documentclass[12pt,a4paper]{article}
\\usepackage[margin=1.6cm]{geometry}
\\usepackage{amsmath,amssymb,array,longtable}
\\usepackage[den]{sangtex}
\\usepackage{sangtoan}
\\sangchantrang{}
\\newcolumntype{L}{>{\\raggedright\\arraybackslash}p{11.6cm}}
\\begin{document}
\\begin{center}
\\textbf{SỞ GIÁO DỤC VÀ ĐÀO TẠO}\\\\ {\\large\\bfseries HƯỚNG DẪN CHẤM ĐỀ KIỂM TRA CUỐI KỲ I}\\\\ Môn: Toán 11
\\end{center}
\\noindent\\textbf{A. Hướng dẫn chung.} Học sinh làm cách khác đúng vẫn cho đủ điểm phần tương ứng.\\par\\medskip
\\noindent\\textbf{B. Đáp án phần tự luận.}\\par
\\renewcommand{\\arraystretch}{1.45}
\\begin{longtable}{|c|L|c|}
\\hline \\textbf{Câu} & \\multicolumn{1}{c|}{\\textbf{Nội dung}} & \\textbf{Điểm}\\\\ \\hline \\endhead
1a & $2\\cos x-\\sqrt3=0 \\Leftrightarrow \\cos x=\\dfrac{\\sqrt3}{2}$ & 0,5\\\\ \\cline{2-3}
 & $\\Leftrightarrow x=\\pm\\dfrac{\\pi}{6}+k2\\pi,\\ k\\in\\Z$ & 0,5\\\\ \\hline
1b & Đặt $t=\\sin x$, $t\\in[-1;1]$, đưa về phương trình $2t^2-t-1=0$ & 0,5\\\\ \\cline{2-3}
 & Giải được $t=1$ hoặc $t=-\\dfrac12$ và kết luận nghiệm & 0,5\\\\ \\hline
2 & Vẽ hình đúng phần cần thiết & 0,25\\\\ \\cline{2-3}
 & Chỉ ra điểm chung $S$ và $O=AC\\cap BD$ của hai mặt phẳng & 0,5\\\\ \\cline{2-3}
 & Kết luận $(SAC)\\cap(SBD)=SO$ & 0,25\\\\ \\hline
\\end{longtable}
\\end{document}
`,m=`\\documentclass[12pt,a4paper]{article}
\\usepackage[margin=1.8cm]{geometry}
\\usepackage{amsmath,amssymb,array,longtable,enumitem}
\\usepackage[xanh]{sangtex}
\\usepackage{sangtoan}
\\sangchantrang{}
\\setlist{nosep,leftmargin=1.2em}
\\newcolumntype{H}{>{\\raggedright\\arraybackslash}p{7.9cm}}
\\begin{document}
\\noindent Trường: THPT Nguyễn Hữu Cảnh \\hfill Họ và tên giáo viên: \\makebox[5cm]{\\dotfill}\\\\
Tổ: Toán -- Tin \\hfill Ngày soạn: \\makebox[5cm]{\\dotfill}
\\begin{center}
{\\large\\bfseries\\color{sangdam} KẾ HOẠCH BÀI DẠY}\\\\ \\textbf{Tên bài dạy: Cấp số cộng}\\\\ Môn học: Toán -- Lớp: 11 -- Thời lượng: 2 tiết
\\end{center}
\\sangmuc{Mục tiêu}
\\textbf{1. Kiến thức:} nhận biết cấp số cộng; nắm công thức số hạng tổng quát và tổng $n$ số hạng đầu.\\\\
\\textbf{2. Năng lực:} tư duy và lập luận toán học, mô hình hoá bài toán thực tế.\\\\
\\textbf{3. Phẩm chất:} chăm chỉ, trung thực, có trách nhiệm khi làm việc nhóm.
\\sangmuc{Thiết bị dạy học và học liệu}
Máy chiếu, phiếu học tập, máy tính cầm tay.
\\sangmuc{Tiến trình dạy học}
\\renewcommand{\\arraystretch}{1.35}
\\newcommand{\\hoatdong}[3]{%
\\subsection*{#1}
\\textbf{a) Mục tiêu:} #2\\par #3}
\\newcommand{\\bangtochuc}[2]{%
\\begin{longtable}{|H|H|}
\\hline \\multicolumn{1}{|c|}{\\textbf{Hoạt động của giáo viên và học sinh}} & \\multicolumn{1}{c|}{\\textbf{Sản phẩm dự kiến}}\\\\ \\hline \\endhead
#1 & #2\\\\ \\hline
\\end{longtable}}
\\hoatdong{Hoạt động 1: Mở đầu}{tạo hứng thú, gợi vấn đề.}{\\textbf{b) Nội dung:} bài toán xếp ghế trong hội trường.}
\\bangtochuc{\\textbf{Chuyển giao:} giáo viên nêu bài toán.\\newline\\textbf{Thực hiện:} học sinh thảo luận cặp đôi.\\newline\\textbf{Báo cáo, kết luận:} giáo viên dẫn vào bài.}{Dãy số ghế $15, 17, 19, \\ldots$}
\\hoatdong{Hoạt động 2: Hình thành kiến thức}{xây dựng định nghĩa và công thức $u_n=u_1+(n-1)d$.}{}
\\bangtochuc{Học sinh đọc sách, trả lời câu hỏi dẫn dắt, ghi định nghĩa.}{$u_{n+1}=u_n+d$ với mọi $n\\in\\N^*$.}
\\hoatdong{Hoạt động 3: Luyện tập}{củng cố công thức.}{}
\\bangtochuc{Làm phiếu học tập theo nhóm 4.}{Lời giải các bài trong phiếu.}
\\hoatdong{Hoạt động 4: Vận dụng}{giải quyết bài toán thực tế.}{}
\\bangtochuc{Giao nhiệm vụ về nhà: bài toán trả góp.}{Bài làm của học sinh.}
\\end{document}
`,l=`\\documentclass[11pt,a4paper,landscape]{article}
\\usepackage[margin=1.3cm]{geometry}
\\usepackage{amsmath,array,multirow,tabularx,colortbl}
\\usepackage[ngoc]{sangtex}
\\pagestyle{empty}
\\newcolumntype{C}[1]{>{\\centering\\arraybackslash}m{#1}}
\\begin{document}
\\begin{center}
{\\large\\bfseries\\color{sangdam} MA TRẬN ĐỀ KIỂM TRA GIỮA HỌC KỲ I -- MÔN TOÁN 12}\\\\ \\textit{Thời gian: 90 phút -- Thang điểm 10}
\\end{center}
\\renewcommand{\\arraystretch}{1.5}
\\noindent\\begin{tabularx}{\\linewidth}{|C{0.8cm}|C{3cm}|X|C{0.9cm}|C{0.9cm}|C{0.9cm}|C{0.9cm}|C{0.9cm}|C{0.9cm}|C{0.9cm}|C{0.9cm}|C{0.9cm}|C{1.3cm}|}
\\hline
\\rowcolor{sangnhat} & & & \\multicolumn{3}{c|}{\\textbf{Nhiều lựa chọn}} & \\multicolumn{3}{c|}{\\textbf{Đúng -- Sai}} & \\multicolumn{3}{c|}{\\textbf{Trả lời ngắn}} & \\\\
\\cline{4-12}
\\rowcolor{sangnhat}\\multirow{-2}{*}{\\textbf{TT}} & \\multirow{-2}{*}{\\textbf{Chủ đề}} & \\multirow{-2}{*}{\\textbf{Nội dung}} & NB & TH & VD & NB & TH & VD & NB & TH & VD & \\multirow{-2}{*}{\\textbf{Điểm}}\\\\
\\hline
1 & \\multirow{3}{=}{\\centering Ứng dụng đạo hàm} & Tính đơn điệu và cực trị & 2 & 1 & & 2 & 1 & 1 & & & & 2,25\\\\
\\cline{1-1}\\cline{3-13}
2 & & Giá trị lớn nhất, nhỏ nhất & 1 & 1 & & & & & & 1 & 1 & 1,50\\\\
\\cline{1-1}\\cline{3-13}
3 & & Tiệm cận, khảo sát đồ thị & 2 & 1 & & 2 & 1 & 1 & & & 1 & 2,25\\\\
\\hline
4 & \\multirow{2}{=}{\\centering Vectơ trong không gian} & Vectơ và các phép toán & 2 & & & 2 & 1 & 1 & & 1 & & 2,25\\\\
\\cline{1-1}\\cline{3-13}
5 & & Toạ độ của vectơ & 1 & 1 & & & 1 & 1 & & & 2 & 1,75\\\\
\\hline
\\rowcolor{sangnhat}\\multicolumn{3}{|r|}{\\textbf{Tổng số câu / ý}} & 8 & 4 & 0 & 6 & 4 & 4 & 0 & 2 & 4 & \\\\
\\hline
\\rowcolor{sangnhat}\\multicolumn{3}{|r|}{\\textbf{Tổng điểm}} & \\multicolumn{3}{c|}{3,0} & \\multicolumn{3}{c|}{4,0} & \\multicolumn{3}{c|}{3,0} & \\textbf{10,0}\\\\
\\hline
\\end{tabularx}
\\medskip\\noindent\\textit{NB: Nhận biết; TH: Thông hiểu; VD: Vận dụng.}
\\end{document}
`,u=`\\documentclass[12pt,a4paper]{article}
\\usepackage{amsmath,amssymb,tikz,tkz-tab,tkz-euclide}
\\usepackage[margin=1.7cm]{geometry}
\\usepackage[loigiai]{ex_test}
\\usepackage[xanh]{sangtex}
\\usepackage{sangtoan}
\\newtheorem{bt}{Bài}
\\newtheorem{vd}{Ví dụ}
\\sangdautrang{Tuyển tập đề}{Toán THPT}
\\renewcommand{\\contentsname}{Danh mục đề}
% Gộp nhiều file đề: thêm các file ở Cấu hình → Tệp đính kèm rồi gọi \\de{tên đề}{tên file}.
\\newcommand{\\de}[2]{%
  \\clearpage\\section{#1}\\setcounter{ex}{0}\\setcounter{bt}{0}
  \\Opensolutionfile{ans}[ans-\\thesection]
  \\IfFileExists{#2}{\\input{#2}}{\\begin{sangchuy}[Chưa có file]Hãy đính kèm file \\texttt{\\detokenize{#2}}.\\end{sangchuy}}
  \\Closesolutionfile{ans}
  \\IfFileExists{ans-\\thesection.tex}{\\par\\medskip\\noindent\\textbf{Bảng đáp án}\\par\\inputansbox{6}{ans-\\thesection}}{}}
\\begin{document}
\\sangbia{Tổ Toán}{Tuyển tập\\\\ đề kiểm tra}{Có lời giải chi tiết}{Nguyễn Văn A}{Trường THPT Nguyễn Hữu Cảnh}
\\tableofcontents
\\de{Đề số 1}{de1.tex}
\\de{Đề số 2}{de2.tex}
\\end{document}
`,d=`\\documentclass[11pt,a4paper,landscape]{article}
\\usepackage{amsmath,amssymb,multicol}
\\usepackage[margin=1.1cm]{geometry}
\\usepackage[dethi]{ex_test}
\\usepackage[den]{sangtex}
\\usepackage{sangtoan}
\\pagestyle{empty}
% Một trang A4 ngang gồm hai đề giống khổ A5, cắt đôi để phát.
\\newcommand{\\deMuoiLam}{%
  \\begin{center}
  \\textbf{TRƯỜNG THPT NGUYỄN HỮU CẢNH}\\\\ \\textbf{KIỂM TRA 15 PHÚT -- ĐẠI SỐ 10}
  \\end{center}
  \\noindent Họ tên: \\dotfill\\ Lớp: \\makebox[1.8cm]{\\dotfill}\\par\\smallskip
  \\setcounter{ex}{0}
  \\begin{ex}
  Trong các câu sau, câu nào là mệnh đề?
  \\choice{Trời đẹp quá!}{\\True $2$ là số nguyên tố.}{Bạn học bài chưa?}{$x+1>0$.}
  \\end{ex}
  \\begin{ex}
  Phủ định của mệnh đề \`\`$\\forall x\\in\\R, x^2\\ge 0$'' là
  \\choice{$\\forall x\\in\\R, x^2<0$}{\\True $\\exists x\\in\\R, x^2<0$}{$\\exists x\\in\\R, x^2\\ge0$}{$\\forall x\\in\\R, x^2\\le 0$}
  \\end{ex}
  \\begin{ex}
  Cho $A=\\{1;2;3\\}$, $B=\\{2;3;4\\}$. Tập $A\\cap B$ là
  \\choice{$\\{1\\}$}{$\\{1;2;3;4\\}$}{\\True $\\{2;3\\}$}{$\\{4\\}$}
  \\end{ex}
  \\begin{ex}
  Số tập con của tập $\\{a;b;c\\}$ là
  \\shortans[...]{8}
  \\end{ex}
}
\\begin{document}
\\setlength{\\columnseprule}{0.4pt}\\setlength{\\columnsep}{1.4cm}
\\begin{multicols}{2}
\\deMuoiLam
\\vfill\\columnbreak
\\deMuoiLam
\\end{multicols}
\\end{document}
`,p=`\\documentclass[12pt,a4paper]{article}
\\usepackage[margin=1.6cm,top=1.8cm]{geometry}
\\usepackage{amsmath,amssymb,tikz}
\\usepackage[dethi]{ex_test}   % đổi [loigiai] để in bản đáp án cho giáo viên
\\usepackage[ngoc]{sangtex}
\\usepackage{sangtoan}
\\newtheorem{vd}{Ví dụ}
\\sangdautrang{Phiếu học tập số 1}{Đại số 10}
\\dotlineans{4}{vd}   % mỗi lời giải của ví dụ thành 4 dòng chấm
\\begin{document}
\\sangtieude{Phiếu học tập}{Hàm số bậc hai}
\\noindent Họ và tên: \\dotfill\\ Lớp: \\makebox[2.5cm]{\\dotfill}\\ Nhóm: \\makebox[1.5cm]{\\dotfill}

\\sangmuc{Khởi động}
Hàm số $y=ax^2+bx+c$ $(a\\ne0)$ có đồ thị là một \\sh{parabol} với đỉnh $I\\left(\\sh{$-\\dfrac{b}{2a}$};\\ \\sh{$-\\dfrac{\\Delta}{4a}$}\\right)$.

\\begin{sangghinho}
Nếu $a>0$ thì hàm số nghịch biến trên \\sangtrong[3cm]\\ và đồng biến trên \\sangtrong[3cm].
\\end{sangghinho}

\\sangmuc{Luyện tập}
\\begin{vd}
Tìm toạ độ đỉnh của parabol $y=x^2-4x+3$.
\\loigiai{Đỉnh $I(2;-1)$.}
\\end{vd}
\\begin{vd}
Lập bảng biến thiên của hàm số $y=-x^2+2x+3$.
\\loigiai{Đỉnh $I(1;4)$, $a<0$.}
\\end{vd}

\\sangmuc{Vận dụng}
\\begin{ex}
Giá trị nhỏ nhất của hàm số $y=x^2-6x+11$ là
\\choice{$1$}{\\True $2$}{$3$}{$11$}
\\loigiai{$y=(x-3)^2+2\\ge 2$.}
\\end{ex}
\\sangmuc{Điều em còn băn khoăn}
\\sangdong{4}
\\end{document}
`,b=`\\documentclass[11pt,a4paper]{article}
\\usepackage[margin=1cm]{geometry}
\\usepackage{amsmath,tikz}
\\usepackage[den]{sangtex}
\\pagestyle{empty}
% Phiếu trả lời theo cấu trúc đề tốt nghiệp THPT. Sửa số câu ở các lệnh \\foreach.
\\newcommand{\\otron}[1]{\\tikz[baseline=-0.7ex]\\node[draw,circle,inner sep=0pt,minimum size=4.6mm,font=\\tiny]{#1};}
\\begin{document}
\\begin{center}
{\\large\\bfseries PHIẾU TRẢ LỜI TRẮC NGHIỆM}\\\\ Môn: \\makebox[4cm]{\\dotfill}\\quad Ngày thi: \\makebox[3cm]{\\dotfill}
\\end{center}
\\noindent Họ và tên: \\dotfill\\ Lớp: \\makebox[2cm]{\\dotfill}\\quad SBD: \\makebox[3cm]{\\dotfill}\\quad Mã đề: \\makebox[2cm]{\\dotfill}

\\medskip\\noindent\\textbf{PHẦN I.} Tô kín một ô tròn cho mỗi câu.\\par\\medskip
\\noindent\\begin{tikzpicture}[y=-1cm]
\\foreach \\q in {1,...,40}{
  \\pgfmathtruncatemacro{\\c}{(\\q-1)/10}\\pgfmathtruncatemacro{\\r}{mod(\\q-1,10)}
  \\node[anchor=east,font=\\small\\bfseries] at (4.7*\\c+0.55,0.58*\\r) {\\q};
  \\foreach \\a [count=\\i] in {A,B,C,D} \\node[draw,circle,inner sep=0pt,minimum size=4.6mm,font=\\tiny] at (4.7*\\c+0.45+0.75*\\i,0.58*\\r) {\\a};
}
\\foreach \\c in {1,2,3} \\draw[gray] (4.7*\\c-0.35,-0.3)--(4.7*\\c-0.35,5.5);
\\end{tikzpicture}

\\bigskip\\noindent\\textbf{PHẦN II.} Mỗi ý tô Đúng (Đ) hoặc Sai (S).\\par\\medskip
\\noindent\\foreach \\q in {1,...,4}{%
\\begin{tabular}{|c|c|c|}
\\hline \\multicolumn{3}{|c|}{\\textbf{Câu \\q}}\\\\ \\hline & Đúng & Sai\\\\ \\hline
a) & \\otron{Đ} & \\otron{S}\\\\ b) & \\otron{Đ} & \\otron{S}\\\\ c) & \\otron{Đ} & \\otron{S}\\\\ d) & \\otron{Đ} & \\otron{S}\\\\ \\hline
\\end{tabular}\\hfill}

\\bigskip\\noindent\\textbf{PHẦN III.} Ghi đáp số vào ô, tô các ô tương ứng.\\par\\medskip
\\noindent\\foreach \\q in {1,...,6}{%
\\begin{tikzpicture}[x=5.4mm,y=-5.2mm]
\\node[font=\\small\\bfseries] at (1.5,-1.35) {Câu \\q};
\\foreach \\x in {0,...,3} \\draw (\\x-0.5,-0.7) rectangle (\\x+0.5,0.35);
\\node[draw,circle,inner sep=0pt,minimum size=4mm,font=\\tiny] at (0,1) {$-$};
\\foreach \\x in {1,2} \\node[draw,circle,inner sep=0pt,minimum size=4mm,font=\\tiny] at (\\x,2) {,};
\\foreach \\d [count=\\i from 3] in {0,...,9} {\\foreach \\x in {0,...,3} \\node[draw,circle,inner sep=0pt,minimum size=4mm,font=\\tiny] at (\\x,\\i) {\\d};}
\\end{tikzpicture}\\hfill}
\\end{document}
`,f=`\\documentclass[12pt,a4paper,openany]{report}
\\usepackage[margin=2cm,top=2.2cm]{geometry}
\\usepackage{amsmath,amssymb,tikz,tkz-tab}
\\usepackage{titlesec}
\\usepackage[loigiai]{ex_test}
\\usepackage[ngoc]{sangtex}
\\usepackage{sangtoan}
\\newtheorem{vd}{Ví dụ}
\\renewcommand{\\contentsname}{Mục lục}
\\renewcommand{\\chaptername}{Chương}
% Mở chương: dải màu có số chương lớn
\\titleformat{\\chapter}[display]{\\normalfont}{}{0pt}{%
  \\begin{tikzpicture}
  \\fill[sangdam] (0,0) rectangle (\\linewidth,2.6);
  \\node[white,anchor=west,font=\\large\\bfseries] at (0.5,1.9) {CHƯƠNG};
  \\node[white,anchor=east,font=\\fontsize{52}{52}\\selectfont\\bfseries] at (\\linewidth-0.5cm,1.3) {\\thechapter};
  \\end{tikzpicture}\\endgraf\\nobreak\\vskip2pt\\color{sangdam}\\Huge\\bfseries}
\\titlespacing*{\\chapter}{0pt}{-20pt}{24pt}
\\titleformat{\\section}{\\Large\\bfseries\\color{sangdam}}{\\thesection}{0.8em}{}[{\\color{sangvua}\\titlerule[1pt]}]
\\sangdautrang{Tuyển tập chuyên đề}{Toán phổ thông}
\\begin{document}
\\sangbia{Tài liệu bồi dưỡng}{Chuyên đề\\\\ Hàm số}{Lí thuyết -- Ví dụ -- Bài tập có lời giải}{Nguyễn Văn A}{Tổ Toán -- 2026}
\\pagenumbering{roman}\\tableofcontents\\clearpage\\pagenumbering{arabic}
\\chapter{Tính đơn điệu}
\\section{Lí thuyết}
\\begin{sangdinhli}
Hàm số có $f'(x)\\ge0$ trên $K$, dấu bằng chỉ xảy ra tại hữu hạn điểm, thì đồng biến trên $K$.
\\end{sangdinhli}
\\section{Ví dụ}
\\begin{vd}
Xét tính đơn điệu của $y=x^3-3x^2$.
\\loigiai{$y'=3x^2-6x$ âm trên $(0;2)$.}
\\end{vd}
\\section{Bài tập}
\\begin{ex}
Hàm số $y=\\dfrac{x+1}{x-1}$ nghịch biến trên
\\choice{$\\R$}{\\True $(-\\infty;1)$ và $(1;+\\infty)$}{$\\R\\setminus\\{1\\}$}{$(-1;1)$}
\\loigiai{$y'=-\\dfrac{2}{(x-1)^2}<0$ với $x\\ne1$.}
\\end{ex}
\\chapter{Cực trị}
\\section{Lí thuyết}
\\begin{sangdinhnghia}[Cực trị]
Điểm cực đại và điểm cực tiểu gọi chung là điểm cực trị.
\\end{sangdinhnghia}
\\end{document}
`,x=`\\documentclass[13pt,a4paper]{extreport}
\\usepackage[left=3cm,right=2cm,top=2cm,bottom=2cm]{geometry}
\\usepackage{amsmath,amssymb,array,setspace,indentfirst,titlesec}
\\usepackage[den]{sangtex}
\\onehalfspacing
\\renewcommand{\\contentsname}{MỤC LỤC}
\\titleformat{\\chapter}[block]{\\normalfont\\bfseries\\large}{PHẦN \\Roman{chapter}.}{0.6em}{\\MakeUppercase}
\\titlespacing*{\\chapter}{0pt}{0pt}{12pt}
\\titleformat{\\section}{\\normalfont\\bfseries}{\\arabic{section}.}{0.5em}{}
\\begin{document}
\\begin{titlepage}
\\begin{tikzpicture}[remember picture,overlay]
\\draw[line width=2.4pt] ([shift={(2.2cm,1.4cm)}]current page.south west) rectangle ([shift={(-1.4cm,-1.4cm)}]current page.north east);
\\draw[line width=0.6pt] ([shift={(2.4cm,1.6cm)}]current page.south west) rectangle ([shift={(-1.6cm,-1.6cm)}]current page.north east);
\\end{tikzpicture}
\\centering
\\textbf{SỞ GIÁO DỤC VÀ ĐÀO TẠO}\\\\ \\textbf{TRƯỜNG THPT NGUYỄN HỮU CẢNH}\\par
\\vspace{4cm}
{\\Large\\bfseries SÁNG KIẾN KINH NGHIỆM}\\par\\vspace{1cm}
{\\LARGE\\bfseries MỘT SỐ BIỆN PHÁP PHÁT TRIỂN NĂNG LỰC MÔ HÌNH HOÁ TOÁN HỌC CHO HỌC SINH LỚP 12\\par}
\\vspace{3cm}
\\begin{tabular}{ll}
Lĩnh vực: & Toán học\\\\ Tác giả: & Nguyễn Văn A\\\\ Tổ chuyên môn: & Toán -- Tin\\\\ Điện thoại: & \\makebox[4cm]{\\dotfill}
\\end{tabular}
\\vfill
\\textbf{Năm học 2026 -- 2027}
\\end{titlepage}
\\tableofcontents
\\chapter{Đặt vấn đề}
\\section{Lí do chọn đề tài}
Chương trình giáo dục phổ thông 2018 chú trọng phát triển năng lực mô hình hoá toán học.
\\section{Mục đích và phạm vi nghiên cứu}
Đề xuất và kiểm nghiệm các biện pháp dạy học trong một học kỳ tại hai lớp 12.
\\chapter{Giải quyết vấn đề}
\\section{Cơ sở lí luận}
Trình bày khái niệm năng lực mô hình hoá và quy trình mô hình hoá.
\\section{Thực trạng}
\\begin{center}
\\begin{tabular}{|l|c|c|}
\\hline Mức độ & Số học sinh & Tỉ lệ\\\\ \\hline Tốt & 12 & 14\\%\\\\ Khá & 31 & 36\\%\\\\ Đạt & 43 & 50\\%\\\\ \\hline
\\end{tabular}
\\end{center}
\\section{Các biện pháp}
\\chapter{Kết luận và kiến nghị}
\\section{Kết luận}
\\section{Kiến nghị}
\\end{document}
`,$=`\\documentclass[10pt,a4paper]{article}
\\usepackage[margin=1cm]{geometry}
\\usepackage{amsmath,amssymb,multicol}
\\usepackage[cam]{sangtex}
\\usepackage{sangtoan}
\\pagestyle{empty}
\\tcbset{muc/.style={sanghop,left=5pt,right=5pt,before skip=9pt}}
\\begin{document}
\\sangtieude{Tờ ghi nhớ}{Công thức Toán 12}
\\begin{multicols}{2}
\\begin{tcolorbox}[muc,title=Đạo hàm]
$(x^\\alpha)'=\\alpha x^{\\alpha-1}$ \\qquad $(\\sqrt x)'=\\dfrac{1}{2\\sqrt x}$\\\\[3pt]
$(\\sin x)'=\\cos x$ \\qquad $(\\cos x)'=-\\sin x$\\\\[3pt]
$(\\e^x)'=\\e^x$ \\qquad $(\\ln x)'=\\dfrac1x$\\\\[3pt]
$(a^x)'=a^x\\ln a$ \\qquad $(\\tan x)'=\\dfrac1{\\cos^2x}$
\\end{tcolorbox}
\\begin{tcolorbox}[muc,title=Nguyên hàm]
$\\displaystyle\\int x^\\alpha\\dx=\\dfrac{x^{\\alpha+1}}{\\alpha+1}+C$\\\\[2pt]
$\\displaystyle\\int\\cos x\\dx=\\sin x+C$\\\\[2pt]
$\\displaystyle\\int\\sin x\\dx=-\\cos x+C$\\\\[2pt]
$\\displaystyle\\int\\e^x\\dx=\\e^x+C$
\\end{tcolorbox}
\\begin{tcolorbox}[muc,title=Logarit]
$\\log_a(bc)=\\log_ab+\\log_ac$\\\\
$\\log_a\\dfrac bc=\\log_ab-\\log_ac$\\\\
$\\log_ab^\\alpha=\\alpha\\log_ab$\\qquad $\\log_ab=\\dfrac{\\log_cb}{\\log_ca}$
\\end{tcolorbox}
\\begin{tcolorbox}[muc,title=Toạ độ trong không gian]
$\\abs{\\vv{AB}}=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$\\\\[3pt]
Mặt phẳng: $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$\\\\[3pt]
Mặt cầu: $(x-a)^2+(y-b)^2+(z-c)^2=R^2$\\\\[3pt]
$d(M,(P))=\\dfrac{\\abs{Ax_0+By_0+Cz_0+D}}{\\sqrt{A^2+B^2+C^2}}$
\\end{tcolorbox}
\\begin{tcolorbox}[muc,title=Khối đa diện và tròn xoay]
Chóp: $V=\\dfrac13Bh$ \\qquad Lăng trụ: $V=Bh$\\\\[3pt]
Nón: $V=\\dfrac13\\pi r^2h$ \\qquad Trụ: $V=\\pi r^2h$\\\\[3pt]
Cầu: $V=\\dfrac43\\pi R^3$, $S=4\\pi R^2$
\\end{tcolorbox}
\\begin{tcolorbox}[muc,title=Xác suất]
$\\Pb{A\\mid B}=\\dfrac{\\Pb{AB}}{\\Pb B}$\\\\[3pt]
$\\Pb A=\\Pb B\\,\\Pb{A\\mid B}+\\Pb{\\overline B}\\,\\Pb{A\\mid\\overline B}$\\\\[3pt]
Bayes: $\\Pb{B\\mid A}=\\dfrac{\\Pb B\\,\\Pb{A\\mid B}}{\\Pb A}$
\\end{tcolorbox}
\\end{multicols}
\\end{document}
`,y=`\\documentclass[12pt,a4paper,landscape]{article}
\\usepackage[margin=1.5cm]{geometry}
\\usepackage{amsmath,array,tabularx,colortbl,multirow}
\\usepackage[xanh]{sangtex}
\\pagestyle{empty}
\\newcolumntype{Y}{>{\\centering\\arraybackslash}X}
\\newcommand{\\tiet}[2]{\\textbf{#1}\\newline{\\small\\itshape #2}}
\\begin{document}
\\sangtieude{Năm học 2026 -- 2027}{Thời khoá biểu giảng dạy}
\\noindent Giáo viên: \\textbf{Nguyễn Văn A} \\hfill Áp dụng từ ngày \\makebox[3cm]{\\dotfill}\\par\\medskip
\\renewcommand{\\arraystretch}{1.5}
\\noindent\\begin{tabularx}{\\linewidth}{|c|c|Y|Y|Y|Y|Y|Y|}
\\hline
\\rowcolor{sangdam}\\color{white}\\textbf{Buổi} & \\color{white}\\textbf{Tiết} & \\color{white}\\textbf{Thứ Hai} & \\color{white}\\textbf{Thứ Ba} & \\color{white}\\textbf{Thứ Tư} & \\color{white}\\textbf{Thứ Năm} & \\color{white}\\textbf{Thứ Sáu} & \\color{white}\\textbf{Thứ Bảy}\\\\ \\hline
\\multirow{5}{*}{Sáng} & 1 & Chào cờ & \\tiet{12A1}{Giải tích} & & \\tiet{12A2}{Hình học} & & \\tiet{11A3}{Đại số}\\\\ \\cline{2-8}
 & 2 & \\tiet{12A1}{Giải tích} & \\tiet{12A1}{Giải tích} & & \\tiet{12A2}{Hình học} & & \\tiet{11A3}{Đại số}\\\\ \\cline{2-8}
 & 3 & \\tiet{11A3}{Hình học} & & \\tiet{12A2}{Giải tích} & & \\tiet{12A1}{Hình học} & \\\\ \\cline{2-8}
 & 4 & & & \\tiet{12A2}{Giải tích} & & \\tiet{12A1}{Hình học} & Sinh hoạt\\\\ \\cline{2-8}
 & 5 & & & & & & \\\\ \\hline
\\rowcolor{sangnhat} & 1 & & \\tiet{Bồi dưỡng}{HSG 12} & & & & \\\\ \\cline{2-8}
\\rowcolor{sangnhat} & 2 & & \\tiet{Bồi dưỡng}{HSG 12} & & & & \\\\ \\cline{2-8}
\\rowcolor{sangnhat}\\multirow{-3}{*}{Chiều} & 3 & & & & Họp tổ & & \\\\ \\hline
\\end{tabularx}
\\end{document}
`,k=`\\documentclass[12pt,a4paper]{article}
\\usepackage{amsmath,amssymb,tikz,tkz-tab,graphicx}
\\usepackage[top=1.5cm,bottom=1.7cm,left=1.7cm,right=1.5cm]{geometry}
\\usepackage[dethi]{ex_test}   % đổi thành [loigiai] để in lời giải, [color] để soát đáp án
\\usepackage[den]{sangtex}
\\usepackage{sangtoan}
\\newcommand{\\made}{0101}
\\sangchantrang{\\made}
\\begin{document}
\\sangdaude{BỘ GIÁO DỤC VÀ ĐÀO TẠO}{ĐỀ THI THAM KHẢO}{KỲ THI TỐT NGHIỆP TRUNG HỌC PHỔ THÔNG NĂM 2027}{TOÁN}{90 phút}{\\made}

\\sangphan{I}{Câu trắc nghiệm nhiều phương án lựa chọn.}{Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi thí sinh chỉ chọn một phương án.}
\\setcounter{ex}{0}
\\Opensolutionfile{ans}[phan1]
\\begin{ex}%[2D1N1-1]
Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=x^2-1$, $\\forall x\\in\\R$. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?
\\choice
{$(-\\infty;-1)$}
{\\True $(-1;1)$}
{$(1;+\\infty)$}
{$(0;2)$}
\\loigiai{Ta có $f'(x)<0 \\Leftrightarrow -1<x<1$.}
\\end{ex}
\\begin{ex}%[2D4N1-1]
Họ nguyên hàm của hàm số $f(x)=3x^2$ là
\\choice
{$6x+C$}
{\\True $x^3+C$}
{$3x^3+C$}
{$\\dfrac{x^3}{3}+C$}
\\loigiai{$\\displaystyle\\int 3x^2\\dx=x^3+C$.}
\\end{ex}
\\Closesolutionfile{ans}

\\sangphan{II}{Câu trắc nghiệm đúng sai.}{Trong mỗi ý \\textbf{a)}, \\textbf{b)}, \\textbf{c)}, \\textbf{d)} ở mỗi câu, thí sinh chọn đúng hoặc sai.}
\\setcounter{ex}{0}
\\Opensolutionfile{ans}[phan2]
\\begin{ex}%[2D1H3-1]
Cho hàm số $y=x^3-3x$.
\\choiceTF[t]
{\\True Tập xác định của hàm số là $\\R$}
{Hàm số đồng biến trên khoảng $(-1;1)$}
{\\True Giá trị cực đại của hàm số bằng $2$}
{Đồ thị hàm số đi qua điểm $M(1;2)$}
\\loigiai{
\\begin{itemchoice}
\\itemch Đa thức xác định trên $\\R$.
\\itemch $y'=3x^2-3<0$ trên $(-1;1)$ nên hàm số nghịch biến.
\\itemch $y(-1)=2$.
\\itemch $y(1)=-2$.
\\end{itemchoice}
}
\\end{ex}
\\Closesolutionfile{ans}

\\sangphan{III}{Câu trắc nghiệm trả lời ngắn.}{Thí sinh trả lời từ câu 1 đến câu 6.}
\\setcounter{ex}{0}
\\Opensolutionfile{ans}[phan3]
\\begin{ex}%[2D4V3-1]
Một vật chuyển động với vận tốc $v(t)=3t^2+1$ (m/s). Quãng đường vật đi được trong $2$ giây đầu tiên là bao nhiêu mét?
\\shortans[oly]{10}
\\loigiai{$s=\\tich{0}{2}(3t^2+1)\\dt=10$.}
\\end{ex}
\\Closesolutionfile{ans}
\\sanghet

% Bảng đáp án: bỏ chú thích khi in bản cho giáo viên
% \\newpage \\centerline{\\bfseries BẢNG ĐÁP ÁN -- MÃ ĐỀ \\made}
% \\medskip\\noindent Phần I.\\par \\inputansbox[1]{6}{phan1}
% \\noindent Phần II.\\par \\inputansbox[2]{2}{phan2}
% \\noindent Phần III.\\par \\inputansbox[1]{4}{phan3}
\\end{document}
`;export{k as _,y as a,$ as b,x as c,f as d,b as e,p as f,d as g,u as h,l as i,m as j,r as k,g as l,s as m,h as n,o,c as p,a as q,i as r,t as s,e as t,n as u};
