const t=[{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc Nhất · Hệ số a>0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $+\\infty$}
	\\tkzTabLine{ , + , }
	\\tkzTabVar{-/$-\\infty$ , +/$+\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc Nhất · Hệ số a<0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $+\\infty$}
	\\tkzTabLine{ , - , }
	\\tkzTabVar{+/$+\\infty$ , -/$-\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc Hai · Hệ Số a>0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $x_{CT}$ , $+\\infty$}
	\\tkzTabLine{ , - , $0$ , + , }
	\\tkzTabVar{+/$+\\infty$ , -/$f(x_{CT})$ , +/$+\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc Hai · Hệ Số a<0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $x_{CD}$ , $+\\infty$}
	\\tkzTabLine{ , + , $0$ , - , }
	\\tkzTabVar{-/$-\\infty$ , +/$f(x_{CD})$ , -/$-\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc 3 · a>0, Delta >0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $x_{CD}$ , $x_{CT}$ , $+\\infty$}
	\\tkzTabLine{ , + , $0$ , - , $0$ , + , }
	\\tkzTabVar{-/$-\\infty$ , +/$f(x_{CD})$ , -/$f(x_{CT})$ , +/$+\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc 3 · a<0, Delta >0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $x_{CT}$ , $x_{CD}$ , $+\\infty$}
	\\tkzTabLine{ , - , $0$ , + , $0$ , - , }
	\\tkzTabVar{+/$+\\infty$ , -/$f(x_{CT})$ , +/$f(x_{CD})$ , -/$-\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc 3 · a>0, Delta=0 nghiệm kép",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $x_0$ , $+\\infty$}
	\\tkzTabLine{ , + , $0$ , + , }
	\\tkzTabVar{-/$-\\infty$ , R , +/$+\\infty$}
	\\tkzTabIma{1}{3}{2}{$f(x_0)$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc 3 · a<0, Delta=0 nghiệm kép",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $x_0$ , $+\\infty$}
	\\tkzTabLine{ , - , $0$ , - , }
	\\tkzTabVar{+/$+\\infty$ , R , -/$-\\infty$}
	\\tkzTabIma{1}{3}{2}{$f(x_0)$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc 3 · a>0, Delta=0 vô nghiệm",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $+\\infty$}
	\\tkzTabLine{ , + , }
	\\tkzTabVar{-/$-\\infty$ , +/$+\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Bậc 3 · a<0, Delta=0 vô nghiệm",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $+\\infty$}
	\\tkzTabLine{ , - , }
	\\tkzTabVar{+/$+\\infty$ , -/$-\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Trùng Phương · a>0, y'=0 3 nghiệm",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $-x_0$ , $0$ , $x_0$ , $+\\infty$}
	\\tkzTabLine{ , - , $0$ , + , $0$ , - , $0$ , + , }
	\\tkzTabVar{+/$+\\infty$ , -/$f(x_0)$, +/$f(0)$ , -/$f(x_0)$ , +/$+\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Trùng Phương · a<0, y'=0 3 nghiệm",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $-x_0$ , $0$ , $x_0$ , $+\\infty$}
	\\tkzTabLine{ , + , $0$ , - , $0$ , + , $0$ , - , }
	\\tkzTabVar{-/$-\\infty$ , +/$f(x_0)$, -/$f(0)$ , +/$f(x_0)$ , -/$-\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Trùng Phương · a>0, y'=0 có 1 nghiệm",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $0$ , $+\\infty$}
	\\tkzTabLine{ , - , $0$ , + , }
	\\tkzTabVar{+/$+\\infty$ , -/$y_{CT}$ , +/$+\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Hàm Số Trùng Phương · a<0, y'=0 có 1 nghiệm",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $0$ , $+\\infty$}
	\\tkzTabLine{ , + , $0$ , - , }
	\\tkzTabVar{-/$-\\infty$ , +/$y_{CD}$ , -/$-\\infty$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Phân Thức Bậc Nhất/ Bậc Nhất · Đạo hàm y'>0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $x_0$ , $+\\infty$}
	\\tkzTabLine{ , + , d , + , }
	\\tkzTabVar{-/$\\dfrac{a}{c}$ , +D-/$+\\infty$/$-\\infty$ , +/$\\dfrac{a}{c}$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Phân Thức Bậc Nhất/ Bậc Nhất · Đạo hàm y'<0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
	{$x$/.7 ,$y'$/.7,$y$/2}
	{$-\\infty$ , $x_0$ , $+\\infty$}
	\\tkzTabLine{ , - , d , - , }
	\\tkzTabVar{+/$\\dfrac{a}{c}$ , -D+/$-\\infty$/$+\\infty$ , -/$\\dfrac{a}{c}$}
\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Phân Thức Bậc Hai/ Bậc Nhất · Đạo hàm y'>0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
		\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
		{$x$/.7 ,$y'$/.7,$y$/2}
		{$-\\infty$, $x_1$ , $txd$ ,$x_2$ , $+\\infty$}
		\\tkzTabLine{,+ , 0 , - , d , - ,0 ,+, }
		\\tkzTabVar{-/$-\\infty$,+/$f(x_1)$,-D+/$-\\infty$/$+\\infty$,-/$f(x_2) $,+/$+\\infty$}
	\\end{tikzpicture}`},{cat:"Bảng Biến Thiên",name:"Phân Thức Bậc Hai/ Bậc Nhất · Đạo hàm y'<0",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
		\\tkzTabInit[nocadre=false,lgt=1,espcl=2,deltacl=0.5]
		{$x$/.7 ,$y'$/.7,$y$/2}
		{$-\\infty$, $x_1$ , $txd$ ,$x_2$ , $+\\infty$}
		\\tkzTabLine{,- , 0 , + , d , + ,0 ,-, }
		\\tkzTabVar{+/$+\\infty$,-/$f(x_1)$,+D-/$+\\infty$/$-\\infty$,+/$f(x_2) $,-/$-\\infty$}
	\\end{tikzpicture}`},{cat:"Đồ Thị Hàm Số",name:"Hàm Số Bậc Nhất · Hệ Số a,b thay đổi",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\a{-2}\\def\\b{3}
	\\draw[color=gray,dash pattern=on 1pt off 1pt,xstep=1.0cm,ystep=1.0cm] (-5.2,-5.2) grid (5.2,5.2);
	\\draw[->] (-5,0) -- (5,0) node[below] {$x$};
	\\draw[->] (0,-5) -- (0,5) node[left] {$y$};
	\\fill (0,0) circle (1pt) node[below left]{$O$};
	\\clip (-5,-5)rectangle(5,5);
	\\draw[thick,samples=150,smooth,domain=-5:5] plot(\\x,{\\a*\\x+(\\b)});
\\end{tikzpicture}`},{cat:"Đồ Thị Hàm Số",name:"Hàm Số Bậc Hai · Hệ Số a,b,c thay đổi",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\a{1}\\def\\b{-2}\\def\\c{3}
	\\draw[color=gray,dash pattern=on 1pt off 1pt,xstep=1.0cm,ystep=1.0cm] (-5.2,-5.2) grid (5.2,5.2);
	\\draw[->] (-5,0) -- (5,0) node[below] {$x$};
	\\draw[->] (0,-5) -- (0,5) node[left] {$y$};
	\\fill (0,0) circle (1pt) node[below left]{$O$};
	\\clip (-5,-5)rectangle(5,5);
	\\draw[thick,samples=150,smooth,domain=-5:5] plot(\\x,{\\a*(\\x)^2+(\\b)*\\x+(\\c)});
\\end{tikzpicture}`},{cat:"Đồ Thị Hàm Số",name:"Hàm Số Trùng Phương · Hệ Số a,b,c thay đổi",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\a{1} \\def\\b{-2}\\def\\c{-2}
	\\draw[color=gray,dash pattern=on 1pt off 1pt,xstep=1.0cm,ystep=1.0cm] (-5.2,-5.2) grid (5.2,5.2);
	\\draw[->] (-5,0) -- (5,0) node[below] {$x$};
	\\draw[->] (0,-5) -- (0,5) node[left] {$y$};
	\\fill (0,0) circle (1pt) node[below left]{$O$};
	\\clip (-5,-5)rectangle(5,5);
	\\draw[thick,samples=150,smooth,domain=-4:4] plot(\\x,{\\a*(\\x)^4+(\\b)*(\\x)^2+(\\c)});
\\end{tikzpicture}`},{cat:"Đồ Thị Hàm Số",name:"Hàm Số Bậc Ba · Hệ Số a,b,c,d thay đổi",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\a{1} \\def\\b{-3}\\def\\c{0}\\def\\d{2}
	\\draw[color=gray,dash pattern=on 1pt off 1pt,xstep=1.0cm,ystep=1.0cm] (-5.2,-5.2) grid (5.2,5.2);
		\\draw[->] (-5,0) -- (5,0) node[below] {$x$};
	\\draw[->] (0,-5) -- (0,5) node[left] {$y$};
	\\fill (0,0) circle (1pt) node[below left]{$O$};
	\\clip (-5,-5)rectangle(5,5);
	\\draw[thick,samples=150,smooth,domain=-5:5] plot(\\x,{\\a*(\\x)^3+(\\b)*(\\x)^2+(\\c)*\\x+(\\d)});
\\end{tikzpicture}`},{cat:"Đồ Thị Hàm Số",name:"Phân Thức Bậc Một/Bậc Một · Hệ Số a,b,c,d thay đổi",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\a{1}	\\def\\b{1}	\\def\\c{1}	\\def\\d{-1}
	\\def\\tcn{\\a/\\c}\\def\\tcd{-\\d/\\c}
	\\draw[color=gray,dash pattern=on 1pt off 1pt,xstep=1.0cm,ystep=1.0cm] (-5.2,-5.2) grid (5.2,5.2);
	\\draw[->] (-5,0) -- (5,0) node[below] {$x$};
	\\draw[->] (0,-5) -- (0,5) node[left] {$y$};
	\\fill (0,0) circle (1pt) node[below left]{$O$};
	\\draw[thick,dashed,blue] (\\tcd,-5)--(\\tcd,5) (-5,\\tcn)--(5,\\tcn);
	\\clip (-5,-5)rectangle(5,5);
	\\pgfmathsetmacro{\\can}{-(\\d)/(\\c)}
	\\draw[magenta,thick,samples=150,smooth,domain=-5:{\\can-.1}] plot(\\x,{(\\a*\\x+(\\b))/(\\c*\\x+(\\d))});
	\\draw[magenta,thick,samples=150,smooth,domain={\\can+.1}:5] plot(\\x,{(\\a*\\x+(\\b))/(\\c*\\x+(\\d))}); 
\\end{tikzpicture}`},{cat:"Đồ Thị Hàm Số",name:"Phân Thức Bậc Hai/Bậc Một · Hệ Số a,b,c,d thay đổi",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	% Định nghĩa các hệ số của hàm số
	\\def\\a{1}	\\def\\b{0}	\\def\\c{1}	\\def\\d{2}	\\def\\e{-1}	
	% Xác định tiệm cận đứng
	\\pgfmathsetmacro{\\tcd}{-\\e/\\d}	
	% Xác định hệ số tự do của tiệm cận xiên
	\\pgfmathsetmacro{\\intercept}{(\\b*\\d - \\e *\\a)/\\d^2}	
	% Vẽ lưới và trục tọa độ
	\\draw[color=gray, dash pattern=on 1pt off 1pt, xstep=1.0cm, ystep=1.0cm] (-5.2, -5.2) grid (5.2, 5.2);
	\\draw[->] (-5, 0) -- (5, 0) node[below] {$x$};
	\\draw[->] (0, -5) -- (0, 5) node[left] {$y$};
	\\fill (0, 0) circle (1pt) node[below left]{$O$};
	% Vẽ các đường tiệm cận đứng
	\\draw[thick, dashed, blue] (\\tcd, -5) -- (\\tcd, 5) node[above] {$x=\\tcd$};	
	% Vẽ tiệm cận xiên
	\\draw[thick, dashed, red] (-5, {(-5)*(\\a/\\d) + \\intercept}) -- (5, {5*(\\a/\\d) + \\intercept}) node[below right] {$y = \\dfrac{\\a}{\\d}x + \\intercept $};
	% Cắt đoạn đồ thị trong khung
	\\clip (-5, -5) rectangle (5, 5);
	% Vẽ đồ thị hàm số
	\\draw[magenta, thick, samples=150, smooth, domain=-5:{\\tcd-.1}] plot (\\x, {(\\a*\\x*\\x + \\b*\\x + \\c)/(\\d*\\x + \\e)});
	\\draw[magenta, thick, samples=150, smooth, domain={\\tcd+.1}:5] plot (\\x, {(\\a*\\x*\\x + \\b*\\x + \\c)/(\\d*\\x + \\e)});
	
\\end{tikzpicture}`},{cat:"Đồ Thị Hàm Số",name:"Hàm Số Biết giao điểm với Ox · Căt Ox 3 nghiệm",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
        % Vẽ trục tọa độ
        \\draw[->] (-1.2,0) -- (4.2,0) node[below] {$x$}; % Trục x
        \\draw[->] (0,-3.25) -- (0,3.5) node[right] {$y$}; % Trục y
        \\draw (3,3.25) node[right] {$f'(x)$}; % Trục y
        \\fill (0,0) circle (1pt) node[below right] {$O$};
        \\fill (1,0) circle (1pt) node[below left] {$1$};
        \\fill (3,0) circle (1pt) node[below right] {$3$};
        % Vẽ đồ thị của hàm f(x)
        \\draw[domain=-0.85:3.3,samples=100,variable=\\x,blue,thick] 
            plot ({\\x}, {(\\x+0.5)*(\\x-1)*(\\x-3)});
        % Tô màu miền dưới đồ thị từ x=1 đến x=3
    \\fill[blue, opacity=0.3] 
    plot[domain=1:3,samples=100,variable=\\x]
        ({\\x}, {(\\x+0.5)*(\\x-1)*(\\x-3)});
        % Ghi chú điểm giao cắt với trục x
        \\foreach \\x in {-0.5, 1, 3} % Các nghiệm của f(x)
            \\draw[fill] (\\x,0) circle (1pt);
    \\end{tikzpicture}`},{cat:"HHKG",name:"Chóp Đáy Tam Giác · Cạnh bên vuông đáy",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\ac{4} \\def\\ab{2} \\def\\h{4} \\def\\gocA{50} 
	\\coordinate[label=left:$A$] (A) at (0,0);
	\\coordinate[label=right:$C$] (C) at (\\ac,0);
	\\coordinate[label=below left:$B$] (B) at (-\\gocA:\\ab);
	\\coordinate[label=above:$S$] (S) at ($(A)+(90:\\h)$);
	\\draw (A)--(B)--(C)--(S)--cycle (S)--(B);
	\\draw[dashed] (A)--(C);
	\\foreach \\diem in {A,B,C,S}	\\fill (\\diem)circle(1pt);
	\\draw (A)--++(90:0.2)--++(0:0.2)--++(-90:0.2);
\\end{tikzpicture}`},{cat:"HHKG",name:"Chóp Đáy Tam Giác · Chóp Đều",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\ac{4} 	\\def\\ab{2} 	\\def\\h{4} \\def\\gocA{50} 
	\\coordinate[label=left:$A$] (A) at (0,0);
	\\coordinate[label=right:$C$] (C) at (\\ac,0);
	\\coordinate[label=below left:$B$] (B) at (-\\gocA:\\ab);
	\\coordinate[label=below right:$M$] (M) at ($(B)!.5!(C)$);
	\\coordinate[label=below:$G$] (G) at ($(A)!2/3!(M)$);
	\\coordinate[label=above:$S$] (S) at ($(G)+(90:\\h)$);
	\\draw (A)--(B)--(C)--(S)--cycle (S)--(B);
	\\draw[dashed] (M)--(A)--(C) (G)--(S);
	\\foreach \\diem in {A,B,C,S,G,M}	\\fill (\\diem)circle(1pt);
\\end{tikzpicture}`},{cat:"HHKG",name:"Chóp Đáy Tam Giác · Chóp (SAB) Vuông Đáy (ABC)",code:`\\begin{tikzpicture}[magenta,scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
		\\def\\ac{4} \\def\\ab{2} \\def\\h{4} \\def\\gocA{50} 
		\\coordinate[label=left:$A$] (A) at (0,0);
		\\coordinate[label=right:$C$] (C) at (\\ac,0);
		\\coordinate[label=below left:$B$] (B) at (-\\gocA:\\ab);
		\\coordinate[label=below left:$M$] (M) at ($(A)!1/2!(B)$);
		\\coordinate[label=above:$S$] (S) at ($(M)+(90:\\h)$);
		\\draw (A)--(B)--(C)--(S)--cycle (M)--(S)--(B);
		\\draw[dashed] (A)--(C);
		\\foreach \\diem in {A,B,C,S,M}	\\fill (\\diem)circle(1pt);
		\\draw (M)--++(90:0.2)--++(-45  :0.2)--++(-90:0.2);
	\\end{tikzpicture}`},{cat:"HHKG",name:"Chóp Đáy Tứ Giác · Mặt Bên Vuông Góc Đáy",code:`\\begin{tikzpicture}[scale=.75, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\bc{3.5} \\def\\ba{2} \\def\\h{4} \\def\\gocB{25}
	\\coordinate[label=below left:$B$] (B) at (0,0);
	\\coordinate[label=above right:$A$] (A) at (\\gocB:\\ba);
	\\coordinate[label=below:$C$] (C) at (\\bc,0);
	\\coordinate[label=right:$D$] (D) at ($(C)-(B)+(A)$);
	\\coordinate[label=above left:$H$] (H) at ($(A)!1/2!(B)$);
	\\coordinate[label=above left:$S$] (S) at ($(H)+(90:\\h)$);
	\\coordinate[label=right:$E$] (E) at ($(C)!1/2!(D)$);
	\\coordinate[label=right:$K$] (K) at ($(S)!1/2!(E)$);
	\\draw (B)--(C)--(D)--(S)--cycle (E)--(S)--(C) ;
	\\draw[dashed] (A)--(D) (H)--(S)--(A)--(B) (K)--(H)--(E);
	\\foreach \\diem in {A,B,C,E,K,D,S,H}	\\fill (\\diem)circle(1pt);
	%\\draw (H)--++(90:0.2)--++(0:0.2)--++(-90:0.2);
\\end{tikzpicture}`},{cat:"HHKG",name:"Chóp Đáy Tứ Giác · SA vuông đáy",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\bc{4} \\def\\ba{2} \\def\\h{4} \\def\\gocB{30} 
	\\coordinate[label=below left:$B$] (B) at (0,0);
	\\coordinate[label=above left:$A$] (A) at (\\gocB:\\ba);
	\\coordinate[label=below:$C$] (C) at (\\bc,0);
	\\coordinate[label=right:$D$] (D) at ($(C)-(B)+(A)$);
	\\coordinate[label=above:$S$] (S) at ($(A)+(90:\\h)$);
	\\draw (B)--(C)--(D)--(S)--cycle (S)--(C);
	\\draw[dashed] (A)--(D) (S)--(A)--(B);
	\\foreach \\diem in {A,B,C,D,S}	
	\\fill (\\diem)circle(1pt);
	\\draw (A)--++(90:0.2)--++(0:0.2)--++(-90:0.2);
\\end{tikzpicture}`},{cat:"HHKG",name:"Chóp Đáy Tứ Giác · Chóp đều S.ABCD",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\bc{4} \\def\\ba{2} \\def\\h{4}  \\def\\gocB{30} 
	\\coordinate[label=below left:$B$] (B) at (0,0);
	\\coordinate[label=above right:$A$] (A) at (\\gocB:\\ba);
	\\coordinate[label=below:$C$] (C) at (\\bc,0);
	\\coordinate[label=right:$D$] (D) at ($(C)-(B)+(A)$);
	\\coordinate[label=below:$O$] (O) at ($(A)!.5!(C)$);
	\\coordinate[label=above:$S$] (S) at ($(O)+(90:\\h)$);
	\\draw (B)--(C)--(D)--(S)--cycle (S)--(C);
	\\draw[dashed] (C)--(A)--(D)--(B) (O)--(S)--(A)--(B);
	\\foreach \\diem in {A,B,C,D,S,O}	\\fill (\\diem)circle(1pt);
\\end{tikzpicture}`},{cat:"HHKG",name:"Lăng Trụ Tam · Lăng Trụ Đứng ABC.A'B'C'",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\ac{4} \\def\\ab{2}  \\def\\h{4}  \\def\\gocA{50} 
	\\coordinate[label=left:$A$] (A) at (0,0);
	\\coordinate[label=right:$C$] (C) at (\\ac,0);
	\\coordinate[label=below left:$B$] (B) at (-\\gocA:\\ab);
	\\coordinate[label=left:$A'$] (A') at ($(A)+(90:\\h)$);
	\\coordinate[label=below left:$B'$] (B') at ($(B)-(A)+(A')$);
	\\coordinate[label=right:$C'$] (C') at ($(C)-(A)+(A')$);
	\\draw (A')--(A)--(B)--(C)--(C')--(A')--(B')--(C') (B)--(B');
	\\draw[dashed] (A)--(C);
	\\foreach \\diem in {A,B,C,A',B',C'} \\fill (\\diem)circle(1pt);
\\end{tikzpicture}`},{cat:"HHKG",name:"Lăng Trụ Tam · Lăng Trụ Nghiêng ABC.A'B'C'",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\ac{4} \\def\\ab{2} \\def\\h{4} \\def\\gocA{50} 
	\\coordinate[label=left:$A$] (A) at (0,0);
	\\coordinate[label=right:$C$] (C) at (\\ac,0);
	\\coordinate[label=below left:$B$] (B) at (-\\gocA:\\ab);
	\\coordinate[label=left:$A'$] (A') at ($(A)+(60:\\h)$);
	\\coordinate[label=below left:$B'$] (B') at ($(B)-(A)+(A')$);
	\\coordinate[label=right:$C'$] (C') at ($(C)-(A)+(A')$);
	\\draw (A')--(A)--(B)--(C)--(C')--(A')--(B')--(C') (B)--(B');
	\\draw[dashed] (A)--(C);
	\\foreach \\diem in {A,B,C,A',B',C'} \\fill (\\diem)circle(1pt);
\\end{tikzpicture}`},{cat:"HHKG",name:"Lăng Trụ Tam · Lăng Trụ Nghiêng ABC.A'B'C' Có H",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\ac{4} \\def\\ab{2} \\def\\h{4} \\def\\gocA{50} 
	\\coordinate[label=left:$A$] (A) at (0,0);
	\\coordinate[label=right:$C$] (C) at (\\ac,0);
	\\coordinate[label=below left:$B$] (B) at (-\\gocA:\\ab);
	\\coordinate[label=left:$M$] (M) at ($(A)!1/2!(B)$);
	\\coordinate[label=left:$A'$] (A') at ($(M)+(90:\\h)$);
	\\coordinate[label=below left:$B'$] (B') at ($(B)-(A)+(A')$);
	\\coordinate[label=right:$C'$] (C') at ($(C)-(A)+(A')$);
	\\draw (A')--(A)--(B)--(C)--(C')--(A')--(B')--(C') (B)--(B');
	\\draw[dashed] (A)--(C);
	\\draw (M)--(A');
	\\foreach \\diem in {A,B,C,A',B',C',M} \\fill (\\diem)circle(1pt);
\\end{tikzpicture}`},{cat:"HHKG",name:"Lăng Trụ Tứ · Lăng Trụ Đứng ABCD.A'B'C'D'",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\bc{4} \\def\\ba{2} \\def\\h{4} \\def\\gocB{35} 
	\\coordinate[label=below left:$B$] (B) at (0,0);
	\\coordinate[label=above left:$A$] (A) at (\\gocB:\\ba);
	\\coordinate[label=below:$C$] (C) at (\\bc,0);
	\\coordinate[label=right:$D$] (D) at ($(C)-(B)+(A)$);
	\\coordinate[label=above left:$A'$] (A') at ($(A)+(90:\\h)$);
	\\coordinate[label=left:$B'$] (B') at ($(B)-(A)+(A')$);
	\\coordinate[label=below right:$C'$] (C') at ($(C)-(A)+(A')$);
	\\coordinate[label=right:$D'$] (D') at ($(D)-(A)+(A')$);
	\\draw (B')--(B)--(C)--(D)--(D')--(A')--(B')--(C')--(D') (C)--(C');
	\\draw[dashed] (A')--(A)--(D) (A)--(B);
	\\foreach \\diem in {A,B,C,D,A',B',C',D'}	\\fill (\\diem)circle(1pt);
\\end{tikzpicture}`},{cat:"HHKG",name:"Lăng Trụ Tứ · Lăng Trụ Nghiêng ABCD.A'B'C'D'",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
	\\def\\bc{4} \\def\\ba{2} \\def\\h{4} \\def\\gocB{35} 
	\\coordinate[label=below left:$B$] (B) at (0,0);
	\\coordinate[label=above left:$A$] (A) at (\\gocB:\\ba);
	\\coordinate[label=below:$C$] (C) at (\\bc,0);
	\\coordinate[label=right:$D$] (D) at ($(C)-(B)+(A)$);
	\\coordinate[label=below:$H$] (H) at ($(B)!0.4!(D)$); % Hình chiếu của A'
	\\coordinate[label=above left:$A'$] (A') at ($(H)+(90:\\h)$);
	\\coordinate[label=left:$B'$] (B') at ($(B)-(A)+(A')$);
	\\coordinate[label=below right:$C'$] (C') at ($(C)-(A)+(A')$);
	\\coordinate[label=right:$D'$] (D') at ($(D)-(A)+(A')$);
	\\draw (B')--(B)--(C)--(D)--(D')--(A')--(B')--(C')--(D') (C)--(C');
	\\draw[dashed] (C)--(A)--(D)--(B) (H)--(A')--(A)--(B);
	\\newcommand{\\gocv}[4][black]{\\draw[#1] ($(#3)!5pt!(#2)$)--($(#3)!2!($($(#3)!5pt!(#2)$)!.5!($(#3)!5pt!(#4)$)$)$)--($(#3)!5pt!(#4)$);}
	\\gocv{A'}{H}{D}
	\\foreach \\diem in {A,B,C,D,A',B',C',D',H}	\\fill (\\diem)circle(1pt);
\\end{tikzpicture}`},{cat:"Biểu Đồ",name:"Biểu Đồ Tròn · Tên trên hình",code:`\\begin{tikzpicture}
	% Định nghĩa các tỉ lệ phần trăm
	\\def\\A{10}
	\\def\\B{20}
	\\def\\C{30}
	\\def\\D{40}
	
	% Định nghĩa các góc tương ứng
	\\pgfmathsetmacro{\\angleA}{3.6*\\A}
	\\pgfmathsetmacro{\\angleB}{3.6*\\B}
	\\pgfmathsetmacro{\\angleC}{3.6*\\C}
	\\pgfmathsetmacro{\\angleD}{3.6*\\D}
	
	% Bán kính của hình tròn
	\\def\\radius{3}
	
	% Vẽ các phần của biểu đồ
	\\fill[blue!50] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=0, radius=\\radius] -- cycle;
	\\fill[red!50] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=\\angleA+\\angleB, radius=\\radius] -- cycle;
	\\fill[green!50] (0,0) -- (\\angleA+\\angleB:\\radius) arc[start angle=\\angleA+\\angleB, end angle=\\angleA+\\angleB+\\angleC, radius=\\radius] -- cycle;
	\\fill[yellow!50] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius) arc[start angle=\\angleA+\\angleB+\\angleC, end angle=360, radius=\\radius] -- cycle;
	
	% Thêm nhãn phần trăm cho các phần bên trong
	\\node at (\\angleA/2:\\radius/2) {\\A\\%};
	\\node at (\\angleA+\\angleB/2:\\radius/2) {\\B\\%};
	\\node at (\\angleA+\\angleB+\\angleC/2:\\radius/2) {\\C\\%};
	\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius/2) {\\D\\%};
% Thêm nhãn tên phần ở trung điểm mỗi cung bên ngoài
\\node at (\\angleA/2:\\radius + 0.25) {A};
\\node at (\\angleA+\\angleB/2:\\radius + 0.25) {B};
\\node at (\\angleA+\\angleB+\\angleC/2:\\radius + 0.25) {C};
\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius + 0.25) {D};
\\end{tikzpicture}`},{cat:"Biểu Đồ",name:"Biểu Đồ Tròn · Tên trên hình có caption",code:`\\begin{figure}[ht]
	\\centering
\\begin{tikzpicture}
	% Định nghĩa các tỉ lệ phần trăm
	\\def\\A{10} \\def\\B{20} \\def\\C{30}	\\def\\D{40}
	% Định nghĩa các góc tương ứng
	\\pgfmathsetmacro{\\angleA}{3.6*\\A}
	\\pgfmathsetmacro{\\angleB}{3.6*\\B}
	\\pgfmathsetmacro{\\angleC}{3.6*\\C}
	\\pgfmathsetmacro{\\angleD}{3.6*\\D}	
	% Bán kính của hình tròn
	\\def\\radius{3}
	\\draw[thick] (0,0) circle (\\radius cm);
	% Vẽ các phần của biểu đồ
	\\fill[blue!50] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=0, radius=\\radius] -- cycle;
	\\fill[red!50] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=\\angleA+\\angleB, radius=\\radius] -- cycle;
	\\fill[green!50] (0,0) -- (\\angleA+\\angleB:\\radius) arc[start angle=\\angleA+\\angleB, end angle=\\angleA+\\angleB+\\angleC, radius=\\radius] -- cycle;
	\\fill[yellow!50] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius) arc[start angle=\\angleA+\\angleB+\\angleC, end angle=360, radius=\\radius] -- cycle;
	
	% Thêm nhãn phần trăm cho các phần bên trong
	\\node at (\\angleA/2:\\radius/2) {\\A\\%};
	\\node at (\\angleA+\\angleB/2:\\radius/2) {\\B\\%};
	\\node at (\\angleA+\\angleB+\\angleC/2:\\radius/2) {\\C\\%};
	\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius/2) {\\D\\%};
% Thêm nhãn tên phần ở trung điểm mỗi cung bên ngoài
\\node at (\\angleA/2:\\radius + 0.25) {A};
\\node at (\\angleA+\\angleB/2:\\radius + 0.25) {B};
\\node at (\\angleA+\\angleB+\\angleC/2:\\radius + 0.25) {C};
\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius + 0.25) {D};
% Vẽ các đường thẳng nối từ tâm ra các điểm chia phần
\\draw[thick] (0,0) -- (\\angleA:\\radius);
\\draw[thick] (0,0) -- (\\angleA+\\angleB:\\radius);
\\draw[thick] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius);
\\draw[thick] (0,0) -- (\\angleA+\\angleB+\\angleC+\\angleD:\\radius);
\\end{tikzpicture}
\\caption{Biểu đồ pie}
\\label{fig:pie}
\\end{figure}`},{cat:"Biểu Đồ",name:"Biểu Đồ Tròn · Tên tách riêng",code:`\\begin{tikzpicture}
	% Định nghĩa các tỉ lệ phần trăm và màu sắc
	\\def\\A{10}
	\\def\\B{20}
	\\def\\C{30}
	\\def\\D{40}
	\\def\\radius{3} % Bán kính của hình tròn
	\\draw[thick] (0,0) circle (\\radius cm);
	% Các màu sắc
	\\definecolor{pieA}{rgb}{1,0,0}   % Red
	\\definecolor{pieB}{rgb}{0,1,1}   % Cyan
	\\definecolor{pieC}{rgb}{1,1,0}   % Yellow
	\\definecolor{pieD}{rgb}{0,1,0.5} % Green!50
	
	% Định nghĩa các góc tương ứng
	\\pgfmathsetmacro{\\angleA}{3.6*\\A}
	\\pgfmathsetmacro{\\angleB}{3.6*\\B}
	\\pgfmathsetmacro{\\angleC}{3.6*\\C}
	\\pgfmathsetmacro{\\angleD}{3.6*\\D}
	
	% Vẽ các phần của biểu đồ
	\\fill[pieA] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=0, radius=\\radius] -- cycle;
	\\fill[pieB] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=\\angleA+\\angleB, radius=\\radius] -- cycle;
	\\fill[pieC] (0,0) -- (\\angleA+\\angleB:\\radius) arc[start angle=\\angleA+\\angleB, end angle=\\angleA+\\angleB+\\angleC, radius=\\radius] -- cycle;
	\\fill[pieD] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius) arc[start angle=\\angleA+\\angleB+\\angleC, end angle=360, radius=\\radius] -- cycle;
	
	% Thêm nhãn phần trăm cho các phần bên trong
	\\node at (\\angleA/2:\\radius/2) {\\A\\%};
	\\node at (\\angleA+\\angleB/2:\\radius/2) {\\B\\%};
	\\node at (\\angleA+\\angleB+\\angleC/2:\\radius/2) {\\C\\%};
	\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius/2) {\\D\\%};
	
	% Vẽ các đường thẳng nối từ tâm ra các điểm chia phần
	\\draw[black, thick] (0,0) -- (\\angleA:\\radius);
	\\draw[black, thick] (0,0) -- (\\angleA+\\angleB:\\radius);
	\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius);
	\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC+\\angleD:\\radius);
	
	% Vẽ chú thích bên cạnh
	\\begin{scope}[xshift=4cm, yshift=1cm]
		% Kích thước của ô vuông chú thích
		\\def\\squareSize{0.4}
		
		% Chú thích A
		\\fill[pieA] (0,0) rectangle (\\squareSize,\\squareSize);
		\\node[right] at (\\squareSize+0.2, 0.5*\\squareSize) {A (\\A\\%)};
		
		% Chú thích B
		\\fill[pieB] (0,-1) rectangle (\\squareSize,-1+\\squareSize);
		\\node[right] at (\\squareSize+0.2, -1+0.5*\\squareSize) {B (\\B\\%)};
		
		% Chú thích C
		\\fill[pieC] (0,-2) rectangle (\\squareSize,-2+\\squareSize);
		\\node[right] at (\\squareSize+0.2, -2+0.5*\\squareSize) {C (\\C\\%)};
		
		% Chú thích D
		\\fill[pieD] (0,-3) rectangle (\\squareSize,-3+\\squareSize);
		\\node[right] at (\\squareSize+0.2, -3+0.5*\\squareSize) {D (\\D\\%)};
	\\end{scope}
\\end{tikzpicture}`},{cat:"Biểu Đồ",name:"Biểu Đồ Tròn · Tên tách riêng có caption",code:`\\begin{figure}[ht]
	\\centering
\\begin{tikzpicture}
	% Định nghĩa các tỉ lệ phần trăm và màu sắc
	\\def\\A{10}
	\\def\\B{20}
	\\def\\C{30}
	\\def\\D{40}
	\\def\\radius{3} % Bán kính của hình tròn
	\\draw[thick] (0,0) circle (\\radius cm);
	% Các màu sắc
	\\definecolor{pieA}{rgb}{1,0,0}   % Red
	\\definecolor{pieB}{rgb}{0,1,1}   % Cyan
	\\definecolor{pieC}{rgb}{1,1,0}   % Yellow
	\\definecolor{pieD}{rgb}{0,1,0.5} % Green!50
	
	% Định nghĩa các góc tương ứng
	\\pgfmathsetmacro{\\angleA}{3.6*\\A}
	\\pgfmathsetmacro{\\angleB}{3.6*\\B}
	\\pgfmathsetmacro{\\angleC}{3.6*\\C}
	\\pgfmathsetmacro{\\angleD}{3.6*\\D}
	
	% Vẽ các phần của biểu đồ
	\\fill[pieA] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=0, radius=\\radius] -- cycle;
	\\fill[pieB] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=\\angleA+\\angleB, radius=\\radius] -- cycle;
	\\fill[pieC] (0,0) -- (\\angleA+\\angleB:\\radius) arc[start angle=\\angleA+\\angleB, end angle=\\angleA+\\angleB+\\angleC, radius=\\radius] -- cycle;
	\\fill[pieD] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius) arc[start angle=\\angleA+\\angleB+\\angleC, end angle=360, radius=\\radius] -- cycle;
	
	% Thêm nhãn phần trăm cho các phần bên trong
	\\node at (\\angleA/2:\\radius/2) {\\A\\%};
	\\node at (\\angleA+\\angleB/2:\\radius/2) {\\B\\%};
	\\node at (\\angleA+\\angleB+\\angleC/2:\\radius/2) {\\C\\%};
	\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius/2) {\\D\\%};
	
	% Vẽ các đường thẳng nối từ tâm ra các điểm chia phần
	\\draw[black, thick] (0,0) -- (\\angleA:\\radius);
	\\draw[black, thick] (0,0) -- (\\angleA+\\angleB:\\radius);
	\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius);
	\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC+\\angleD:\\radius);
	
	% Vẽ chú thích bên cạnh
	\\begin{scope}[xshift=4cm, yshift=1cm]
		% Kích thước của ô vuông chú thích
		\\def\\squareSize{0.4}
		
		% Chú thích A
		\\fill[pieA] (0,0) rectangle (\\squareSize,\\squareSize);
		\\node[right] at (\\squareSize+0.2, 0.5*\\squareSize) {A (\\A\\%)};
		
		% Chú thích B
		\\fill[pieB] (0,-1) rectangle (\\squareSize,-1+\\squareSize);
		\\node[right] at (\\squareSize+0.2, -1+0.5*\\squareSize) {B (\\B\\%)};
		
		% Chú thích C
		\\fill[pieC] (0,-2) rectangle (\\squareSize,-2+\\squareSize);
		\\node[right] at (\\squareSize+0.2, -2+0.5*\\squareSize) {C (\\C\\%)};
		
		% Chú thích D
		\\fill[pieD] (0,-3) rectangle (\\squareSize,-3+\\squareSize);
		\\node[right] at (\\squareSize+0.2, -3+0.5*\\squareSize) {D (\\D\\%)};
	\\end{scope}
\\end{tikzpicture}
\\caption{Hình minh họa biểu đồ pie}
\\label{fig:pie-minh-hoa}
\\end{figure}`},{cat:"Biểu Đồ",name:"Biểu Đồ Tròn · Các phần tách ra 1 chút",code:`\\begin{tikzpicture}
		% Định nghĩa các tỉ lệ phần trăm và màu sắc
		\\def\\A{10}
		\\def\\B{20}
		\\def\\C{30}
		\\def\\D{40}
		\\def\\radius{3} % Bán kính của hình tròn
		\\def\\explodeB{0.25} % Khoảng cách tách phần B
		
		% Các màu sắc
		\\definecolor{pieA}{rgb}{1,0,0}   % Red
		\\definecolor{pieB}{rgb}{0,1,1}   % Cyan
		\\definecolor{pieC}{rgb}{1,1,0}   % Yellow
		\\definecolor{pieD}{rgb}{0,1,0.5} % Green!50
		
		% Định nghĩa các góc tương ứng
		\\pgfmathsetmacro{\\angleA}{3.6*\\A}
		\\pgfmathsetmacro{\\angleB}{3.6*\\B}
		\\pgfmathsetmacro{\\angleC}{3.6*\\C}
		\\pgfmathsetmacro{\\angleD}{3.6*\\D}
		
		% Tính toán các tọa độ cho phần tách ra
		\\pgfmathsetmacro{\\midAngleB}{\\angleA + \\angleB/2}
		\\pgfmathsetmacro{\\xB}{\\explodeB*cos(\\midAngleB)}
		\\pgfmathsetmacro{\\yB}{\\explodeB*sin(\\midAngleB)}
		
		% Vẽ các phần của biểu đồ
		\\fill[pieA] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=0, radius=\\radius] -- cycle;
		\\fill[pieB] (\\xB,\\yB) -- ({\\xB + \\radius*cos(\\angleA)}, {\\yB + \\radius*sin(\\angleA)}) arc[start angle=\\angleA, end angle=\\angleA+\\angleB, radius=\\radius] -- cycle;
		\\fill[pieC] (0,0) -- (\\angleA+\\angleB:\\radius) arc[start angle=\\angleA+\\angleB, end angle=\\angleA+\\angleB+\\angleC, radius=\\radius] -- cycle;
		\\fill[pieD] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius) arc[start angle=\\angleA+\\angleB+\\angleC, end angle=360, radius=\\radius] -- cycle;
		
		% Thêm nhãn phần trăm cho các phần bên trong
		\\node at (\\angleA/2:\\radius/2) {\\A\\%};
		\\node at ({\\xB + (\\radius/2)*cos(\\midAngleB)}, {\\yB + (\\radius/2)*sin(\\midAngleB)}) {\\B\\%};
		\\node at (\\angleA+\\angleB+\\angleC/2:\\radius/2) {\\C\\%};
		\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius/2) {\\D\\%};
		
		% Vẽ các đường thẳng nối từ tâm ra các điểm chia phần
		\\draw[black, thick] (0,0) -- (\\angleA:\\radius);
		\\draw[black, thick] (0,0) -- (\\angleA+\\angleB:\\radius);
		\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius);
		\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC+\\angleD:\\radius);
		
		% Vẽ chú thích bên cạnh
		\\begin{scope}[xshift=4cm, yshift=1cm]
			% Kích thước của ô vuông chú thích
			\\def\\squareSize{0.4}			
			% Chú thích A
			\\fill[pieA] (0,0) rectangle (\\squareSize,\\squareSize);
			\\node[right] at (\\squareSize+0.2, 0.5*\\squareSize) {A (\\A\\%)};
			
			% Chú thích B
			\\fill[pieB] (0,-1) rectangle (\\squareSize,-1+\\squareSize);
			\\node[right] at (\\squareSize+0.2, -1+0.5*\\squareSize) {B (\\B\\%)};
			
			% Chú thích C
			\\fill[pieC] (0,-2) rectangle (\\squareSize,-2+\\squareSize);
			\\node[right] at (\\squareSize+0.2, -2+0.5*\\squareSize) {C (\\C\\%)};
			
			% Chú thích D
			\\fill[pieD] (0,-3) rectangle (\\squareSize,-3+\\squareSize);
			\\node[right] at (\\squareSize+0.2, -3+0.5*\\squareSize) {D (\\D\\%)};
		\\end{scope}
	\\end{tikzpicture}`},{cat:"Biểu Đồ",name:"Biểu Đồ Tròn · Hai biểu đồ ngang nhau",code:`\\begin{figure}[ht]
	\\centering
	\\begin{minipage}{0.35\\textwidth}
		\\centering
		\\begin{tikzpicture}[scale=0.7]
			% Định nghĩa các tỉ lệ phần trăm và màu sắc cho biểu đồ 1
			\\def\\A{10}
			\\def\\B{20}
			\\def\\C{30}
			\\def\\D{40}
			\\def\\radius{3} % Bán kính của hình tròn
			\\def\\explodeB{0.25} % Khoảng cách tách phần B
			
			% Các màu sắc
			\\definecolor{pieA}{rgb}{1,0,0}   % Red
			\\definecolor{pieB}{rgb}{0,0,1}   % Blue
			\\definecolor{pieC}{rgb}{1,1,0}   % Yellow
			\\definecolor{pieD}{rgb}{0,1,0.5} % Green!50
			
			% Định nghĩa các góc tương ứng
			\\pgfmathsetmacro{\\angleA}{3.6*\\A}
			\\pgfmathsetmacro{\\angleB}{3.6*\\B}
			\\pgfmathsetmacro{\\angleC}{3.6*\\C}
			\\pgfmathsetmacro{\\angleD}{3.6*\\D}
			
			% Tính toán các tọa độ cho phần tách ra
			\\pgfmathsetmacro{\\midAngleB}{\\angleA + \\angleB/2}
			\\pgfmathsetmacro{\\xB}{\\explodeB*cos(\\midAngleB)}
			\\pgfmathsetmacro{\\yB}{\\explodeB*sin(\\midAngleB)}
			
			% Vẽ các phần của biểu đồ 1
			\\fill[pieA] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=0, radius=\\radius] -- cycle;
			\\fill[pieB] (\\xB,\\yB) -- ({\\xB + \\radius*cos(\\angleA)}, {\\yB + \\radius*sin(\\angleA)}) arc[start angle=\\angleA, end angle=\\angleA+\\angleB, radius=\\radius] -- cycle;
			\\fill[pieC] (0,0) -- (\\angleA+\\angleB:\\radius) arc[start angle=\\angleA+\\angleB, end angle=\\angleA+\\angleB+\\angleC, radius=\\radius] -- cycle;
			\\fill[pieD] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius) arc[start angle=\\angleA+\\angleB+\\angleC, end angle=360, radius=\\radius] -- cycle;
			
			% Thêm nhãn phần trăm cho các phần bên trong
			\\node at (\\angleA/2:\\radius/2) {\\A\\%};
			\\node at ({\\xB + (\\radius/2)*cos(\\midAngleB)}, {\\yB + (\\radius/2)*sin(\\midAngleB)}) {\\B\\%};
			\\node at (\\angleA+\\angleB+\\angleC/2:\\radius/2) {\\C\\%};
			\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius/2) {\\D\\%};
			
			% Vẽ các đường thẳng nối từ tâm ra các điểm chia phần
			\\draw[black, thick] (0,0) -- (\\angleA:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleA+\\angleB:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC+\\angleD:\\radius);
			
			% Vẽ chú thích bên cạnh
			\\begin{scope}[xshift=4cm, yshift=1cm]
				% Kích thước của ô vuông chú thích
				\\def\\squareSize{0.4}
				
				% Chú thích A
				\\fill[pieA] (0,0) rectangle (\\squareSize,\\squareSize);
				\\node[right] at (\\squareSize+0.2, 0.5*\\squareSize) {A (\\A\\%)};
				
				% Chú thích B
				\\fill[pieB] (0,-1) rectangle (\\squareSize,-1+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -1+0.5*\\squareSize) {B (\\B\\%)};
				
				% Chú thích C
				\\fill[pieC] (0,-2) rectangle (\\squareSize,-2+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -2+0.5*\\squareSize) {C (\\C\\%)};
				
				% Chú thích D
				\\fill[pieD] (0,-3) rectangle (\\squareSize,-3+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -3+0.5*\\squareSize) {D (\\D\\%)};
			\\end{scope}
		\\end{tikzpicture}
		\\caption{Biểu đồ 1}
		\\label{fig:pie1}
	\\end{minipage}
	\\hfill
	\\begin{minipage}{0.35\\textwidth}
		\\centering
		\\begin{tikzpicture}[scale=0.7]
			% Định nghĩa các tỉ lệ phần trăm và màu sắc cho biểu đồ 2
			\\def\\E{15}
			\\def\\F{25}
			\\def\\G{20}
			\\def\\H{40}
			\\def\\radius{3} % Bán kính của hình tròn
			\\def\\explodeG{0.25} % Khoảng cách tách phần G
			
			% Các màu sắc
			\\definecolor{pieE}{rgb}{1,0.5,0}   % Orange
			\\definecolor{pieF}{rgb}{1,0.75,0.8} % Pink
			\\definecolor{pieG}{rgb}{0.5,0,0.5}  % Purple
			\\definecolor{pieH}{rgb}{0,1,1}      % Cyan!50
			
			% Định nghĩa các góc tương ứng
			\\pgfmathsetmacro{\\angleE}{3.6*\\E}
			\\pgfmathsetmacro{\\angleF}{3.6*\\F}
			\\pgfmathsetmacro{\\angleG}{3.6*\\G}
			\\pgfmathsetmacro{\\angleH}{3.6*\\H}
			
			% Tính toán các tọa độ cho phần tách ra
			\\pgfmathsetmacro{\\midAngleG}{\\angleE + \\angleF + \\angleG/2}
			\\pgfmathsetmacro{\\xG}{\\explodeG*cos(\\midAngleG)}
			\\pgfmathsetmacro{\\yG}{\\explodeG*sin(\\midAngleG)}
			
			% Vẽ các phần của biểu đồ 2
			\\fill[pieE] (0,0) -- (\\angleE:\\radius) arc[start angle=\\angleE, end angle=0, radius=\\radius] -- cycle;
			\\fill[pieF] (0,0) -- (\\angleE:\\radius) arc[start angle=\\angleE, end angle=\\angleE+\\angleF, radius=\\radius] -- cycle;
			\\fill[pieG] (\\xG,\\yG) -- ({\\xG + \\radius*cos(\\angleE+\\angleF)}, {\\yG + \\radius*sin(\\angleE+\\angleF)}) arc[start angle=\\angleE+\\angleF, end angle=\\angleE+\\angleF+\\angleG, radius=\\radius] -- cycle;
			\\fill[pieH] (0,0) -- (\\angleE+\\angleF+\\angleG:\\radius) arc[start angle=\\angleE+\\angleF+\\angleG, end angle=360, radius=\\radius] -- cycle;
			
			% Thêm nhãn phần trăm cho các phần bên trong
			\\node at (\\angleE/2:\\radius/2) {\\E\\%};
			\\node at (\\angleE+\\angleF/2:\\radius/2) {\\F\\%};
			\\node at ({\\xG + (\\radius/2)*cos(\\midAngleG)}, {\\yG + (\\radius/2)*sin(\\midAngleG)}) {\\G\\%};
			\\node at (\\angleE+\\angleF+\\angleG+\\angleH/2:\\radius/2) {\\H\\%};
			
			% Vẽ các đường thẳng nối từ tâm ra các điểm chia phần
			\\draw[black, thick] (0,0) -- (\\angleE:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleE+\\angleF:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleE+\\angleF+\\angleG:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleE+\\angleF+\\angleG+\\angleH:\\radius);
			
			% Vẽ chú thích bên cạnh
			\\begin{scope}[xshift=4cm, yshift=1cm]
				% Kích thước của ô vuông chú thích
				\\def\\squareSize{0.4}
				
				% Chú thích E
				\\fill[pieE] (0,0) rectangle (\\squareSize,\\squareSize);
				\\node[right] at (\\squareSize+0.2, 0.5*\\squareSize) {E (\\E\\%)};
				
				% Chú thích F
				\\fill[pieF] (0,-1) rectangle (\\squareSize,-1+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -1+0.5*\\squareSize) {F (\\F\\%)};
				
				% Chú thích G
				\\fill[pieG] (0,-2) rectangle (\\squareSize,-2+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -2+0.5*\\squareSize) {G (\\G\\%)};
				
				% Chú thích H
				\\fill[pieH] (0,-3) rectangle (\\squareSize,-3+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -3+0.5*\\squareSize) {H (\\H\\%)};
			\\end{scope}
		\\end{tikzpicture}
		\\caption{Biểu đồ 2}
		\\label{fig:pie2}
	\\end{minipage}
	\\label{fig:pies}
\\end{figure}`},{cat:"Biểu Đồ",name:"Biểu Đồ Tròn · Hai biểu đồ dọc",code:`\\begin{figure}[ht]
	\\centering
	\\begin{minipage}{0.5\\textwidth}
		\\centering
		\\begin{tikzpicture}[scale=0.8]
			% Định nghĩa các tỉ lệ phần trăm và màu sắc cho biểu đồ 1
			\\def\\A{10}
			\\def\\B{20}
			\\def\\C{30}
			\\def\\D{40}
			\\def\\radius{3} % Bán kính của hình tròn
			\\def\\explodeB{0.25} % Khoảng cách tách phần B
			
			% Các màu sắc
			\\definecolor{pieA}{rgb}{1,0,0}   % Red
			\\definecolor{pieB}{rgb}{0,0,1}   % Blue
			\\definecolor{pieC}{rgb}{1,1,0}   % Yellow
			\\definecolor{pieD}{rgb}{0,1,0.5} % Green!50
			
			% Định nghĩa các góc tương ứng
			\\pgfmathsetmacro{\\angleA}{3.6*\\A}
			\\pgfmathsetmacro{\\angleB}{3.6*\\B}
			\\pgfmathsetmacro{\\angleC}{3.6*\\C}
			\\pgfmathsetmacro{\\angleD}{3.6*\\D}
			
			% Tính toán các tọa độ cho phần tách ra
			\\pgfmathsetmacro{\\midAngleB}{\\angleA + \\angleB/2}
			\\pgfmathsetmacro{\\xB}{\\explodeB*cos(\\midAngleB)}
			\\pgfmathsetmacro{\\yB}{\\explodeB*sin(\\midAngleB)}
			
			% Vẽ các phần của biểu đồ 1
			\\fill[pieA] (0,0) -- (\\angleA:\\radius) arc[start angle=\\angleA, end angle=0, radius=\\radius] -- cycle;
			\\fill[pieB] (\\xB,\\yB) -- ({\\xB + \\radius*cos(\\angleA)}, {\\yB + \\radius*sin(\\angleA)}) arc[start angle=\\angleA, end angle=\\angleA+\\angleB, radius=\\radius] -- cycle;
			\\fill[pieC] (0,0) -- (\\angleA+\\angleB:\\radius) arc[start angle=\\angleA+\\angleB, end angle=\\angleA+\\angleB+\\angleC, radius=\\radius] -- cycle;
			\\fill[pieD] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius) arc[start angle=\\angleA+\\angleB+\\angleC, end angle=360, radius=\\radius] -- cycle;
			
			% Thêm nhãn phần trăm cho các phần bên trong
			\\node at (\\angleA/2:\\radius/2) {\\A\\%};
			\\node at ({\\xB + (\\radius/2)*cos(\\midAngleB)}, {\\yB + (\\radius/2)*sin(\\midAngleB)}) {\\B\\%};
			\\node at (\\angleA+\\angleB+\\angleC/2:\\radius/2) {\\C\\%};
			\\node at (\\angleA+\\angleB+\\angleC+\\angleD/2:\\radius/2) {\\D\\%};
			
			% Vẽ các đường thẳng nối từ tâm ra các điểm chia phần
			\\draw[black, thick] (0,0) -- (\\angleA:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleA+\\angleB:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleA+\\angleB+\\angleC+\\angleD:\\radius);
			
			% Vẽ chú thích bên cạnh
			\\begin{scope}[xshift=4cm, yshift=1cm]
				% Kích thước của ô vuông chú thích
				\\def\\squareSize{0.4}
				
				% Chú thích A
				\\fill[pieA] (0,0) rectangle (\\squareSize,\\squareSize);
				\\node[right] at (\\squareSize+0.2, 0.5*\\squareSize) {A (\\A\\%)};
				
				% Chú thích B
				\\fill[pieB] (0,-1) rectangle (\\squareSize,-1+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -1+0.5*\\squareSize) {B (\\B\\%)};
				
				% Chú thích C
				\\fill[pieC] (0,-2) rectangle (\\squareSize,-2+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -2+0.5*\\squareSize) {C (\\C\\%)};
				
				% Chú thích D
				\\fill[pieD] (0,-3) rectangle (\\squareSize,-3+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -3+0.5*\\squareSize) {D (\\D\\%)};
			\\end{scope}
		\\end{tikzpicture}
		\\caption{Biểu đồ 1}
		\\label{fig:pie1}
	\\end{minipage}
	\\hfill
	\\begin{minipage}{0.5\\textwidth}
		\\centering
		\\begin{tikzpicture}[scale=0.8]
			% Định nghĩa các tỉ lệ phần trăm và màu sắc cho biểu đồ 2
			\\def\\E{15}
			\\def\\F{25}
			\\def\\G{20}
			\\def\\H{40}
			\\def\\radius{3} % Bán kính của hình tròn
			\\def\\explodeG{0.25} % Khoảng cách tách phần G
			
			% Các màu sắc
			\\definecolor{pieE}{rgb}{1,0.5,0}   % Orange
			\\definecolor{pieF}{rgb}{1,0.75,0.8} % Pink
			\\definecolor{pieG}{rgb}{0.5,0,0.5}  % Purple
			\\definecolor{pieH}{rgb}{0,1,1}      % Cyan!50
			
			% Định nghĩa các góc tương ứng
			\\pgfmathsetmacro{\\angleE}{3.6*\\E}
			\\pgfmathsetmacro{\\angleF}{3.6*\\F}
			\\pgfmathsetmacro{\\angleG}{3.6*\\G}
			\\pgfmathsetmacro{\\angleH}{3.6*\\H}
			
			% Tính toán các tọa độ cho phần tách ra
			\\pgfmathsetmacro{\\midAngleG}{\\angleE + \\angleF + \\angleG/2}
			\\pgfmathsetmacro{\\xG}{\\explodeG*cos(\\midAngleG)}
			\\pgfmathsetmacro{\\yG}{\\explodeG*sin(\\midAngleG)}
			
			% Vẽ các phần của biểu đồ 2
			\\fill[pieE] (0,0) -- (\\angleE:\\radius) arc[start angle=\\angleE, end angle=0, radius=\\radius] -- cycle;
			\\fill[pieF] (0,0) -- (\\angleE:\\radius) arc[start angle=\\angleE, end angle=\\angleE+\\angleF, radius=\\radius] -- cycle;
			\\fill[pieG] (\\xG,\\yG) -- ({\\xG + \\radius*cos(\\angleE+\\angleF)}, {\\yG + \\radius*sin(\\angleE+\\angleF)}) arc[start angle=\\angleE+\\angleF, end angle=\\angleE+\\angleF+\\angleG, radius=\\radius] -- cycle;
			\\fill[pieH] (0,0) -- (\\angleE+\\angleF+\\angleG:\\radius) arc[start angle=\\angleE+\\angleF+\\angleG, end angle=360, radius=\\radius] -- cycle;
			
			% Thêm nhãn phần trăm cho các phần bên trong
			\\node at (\\angleE/2:\\radius/2) {\\E\\%};
			\\node at (\\angleE+\\angleF/2:\\radius/2) {\\F\\%};
			\\node at ({\\xG + (\\radius/2)*cos(\\midAngleG)}, {\\yG + (\\radius/2)*sin(\\midAngleG)}) {\\G\\%};
			\\node at (\\angleE+\\angleF+\\angleG+\\angleH/2:\\radius/2) {\\H\\%};
			
			% Vẽ các đường thẳng nối từ tâm ra các điểm chia phần
			\\draw[black, thick] (0,0) -- (\\angleE:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleE+\\angleF:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleE+\\angleF+\\angleG:\\radius);
			\\draw[black, thick] (0,0) -- (\\angleE+\\angleF+\\angleG+\\angleH:\\radius);
			
			% Vẽ chú thích bên cạnh
			\\begin{scope}[xshift=4cm, yshift=1cm]
				% Kích thước của ô vuông chú thích
				\\def\\squareSize{0.4}
				
				% Chú thích E
				\\fill[pieE] (0,0) rectangle (\\squareSize,\\squareSize);
				\\node[right] at (\\squareSize+0.2, 0.5*\\squareSize) {E (\\E\\%)};
				
				% Chú thích F
				\\fill[pieF] (0,-1) rectangle (\\squareSize,-1+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -1+0.5*\\squareSize) {F (\\F\\%)};
				
				% Chú thích G
				\\fill[pieG] (0,-2) rectangle (\\squareSize,-2+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -2+0.5*\\squareSize) {G (\\G\\%)};
				
				% Chú thích H
				\\fill[pieH] (0,-3) rectangle (\\squareSize,-3+\\squareSize);
				\\node[right] at (\\squareSize+0.2, -3+0.5*\\squareSize) {H (\\H\\%)};
			\\end{scope}
		\\end{tikzpicture}
		\\caption{Biểu đồ 2}
		\\label{fig:pie2}
	\\end{minipage}
	\\label{fig:pies}
\\end{figure}`},{cat:"Biểu Đồ",name:"Biểu đồ cột · Cột tự động",code:`% Hàm để vẽ biểu đồ cột
	\\newcommand{\\drawBarChart}[3]{% \\drawBarChart{x_values}{y_values}{labels}
		\\begin{tikzpicture}
			\\clip(-1,-1) rectangle (12,10);
			\\pgfmathsetmacro{\\numBars}{dim(#2)} % Số lượng cột
			\\foreach \\x [count=\\i] in #1 { % Duyệt qua các giá trị x
				\\pgfmathsetmacro{\\y}{#2[\\i-1]} % Giá trị y tương ứng
				\\pgfmathsetmacro{\\label}{#3[\\i-1]} % Nhãn tương ứng
				\\pgfmathsetmacro{\\l}{3*sin(\\i*20)} % Giá trị biến đổi tùy ý
				\\fill[blue!50,opacity=0.5,draw=blue,line width=0.5pt] 
				(\\i,0) rectangle ({\\i+1},{\\y});
				\\path (\\i+0.5,0) node[below] {\\label}; % Vẽ nhãn bên dưới
			}
			% Vẽ trục tọa độ
			\\draw[-stealth,teal] (0,0) -- (0,9.5) node[right] {\\textbf{ trục y}};
			\\draw[-stealth,teal] (0,0) -- (10,0) node[below,text width=3.5 cm,align=center] 
			{\\textbf{Trục x \\\\(đon vị)}};
			% Vẽ các đường lưới
			\\foreach \\i in {1,...,9} {
				\\draw[gray!60] (0,\\i) -- (10,\\i);
				\\draw[fill=black] (0,\\i) circle (1pt) node[left] {\\i};
			}
		\\end{tikzpicture}
	}
	
	% Gọi hàm để vẽ biểu đồ
	\\drawBarChart{{1,2,3,4,5,6,7}}{{3,4,6,5,5,3,3}}{{"5{,}5","5{,}7","5{,}9","6{,}1","6{,}3","6{,}5","6{,}7"}}`},{cat:"Khối Tròn Xoay",name:"Quay Quanh Ox · Quay f(x)",code:`\\begin{tikzpicture}   
 \\def\\xA{0.5}\\def\\yA{1.75}
 \\def\\xB{2}  \\def\\yB{0}
 \\def\\xC{4} \\def\\yC{2}
 \\def\\xD{7} \\def\\yD{1}
 \\def\\xE{9} \\def\\yE{1.5} 
 \\pgfmathsetmacro{\\ymax}{max(\\yA,\\yB,\\yC,\\yD,\\yE)}
 \\pgfmathsetmacro{\\ymin}{-\\ymax-1}
 \\pgfmathsetmacro{\\ymaxNew}{\\ymax+1}
 \\draw[->] (0,\\ymin) -- (0,\\ymaxNew) node[above] {$y$};
 \\draw[->](-1,0) -- (\\xE+1,0) node[above] {$x$};
 \\coordinate (A) at (\\xA,\\yA);
 \\coordinate (B) at (\\xB,\\yB);
 \\coordinate (C) at (\\xC,\\yC);
 \\coordinate (D) at (\\xD,\\yD);
 \\coordinate (E) at (\\xE,\\yE);
 \\coordinate (A') at (\\xA,{-\\yA});
 \\coordinate (B') at (\\xB,{-\\yB});
 \\coordinate (C') at (\\xC,{-\\yC});
 \\coordinate (D') at (\\xD,{-\\yD});
 \\coordinate (E') at (\\xE,{-\\yE});
 \\draw[dashed] (A)--(A') (B)--(B') (C)--(C') (D)--(D') (E)--(E');
 \\draw[smooth, thick] plot coordinates {(A) (B) (C) (D) (E)};
 \\draw[smooth, thick] plot coordinates {(A') (B') (C') (D') (E')};
 \\filldraw[dashed,pattern=dots, pattern color=blue] (\\xA,0) -- (\\xA,\\yA) -- plot[smooth] coordinates {(\\xA,\\yA) (\\xB,\\yB) (\\xC,\\yC) (\\xD,\\yD) (\\xE,\\yE)} -- (\\xE,0) -- cycle;
 \\foreach \\point/\\y in {A/\\yA, B/\\yB, C/\\yC, D/\\yD} {
 \\coordinate (Mid\\point) at ($(\\point)!0.5!(\\point')$);
 \\draw[blue] (Mid\\point) ++(90:\\y/4 and \\y) arc (90:270:\\y/4 and \\y);
 \\draw[dashed,red] (Mid\\point) ++(270:\\y/4 and \\y) arc (270:450:\\y/4 and \\y);
 }
 \\coordinate (MidE) at ($(E)!0.5!(E')$);
 \\draw[blue] (MidE) ellipse (\\yE/4 and \\yE);
 \\foreach \\point/\\label in {C/f(x)} {
 \\fill (\\point) circle (0.1pt) node[above right] {$\\label$};
 }
 \\fill (0,0) circle (1.5pt) node[above left]{$O$};
 \\end{tikzpicture}`},{cat:"Khối Tròn Xoay",name:"Khối Nón · Nón Cơ Bản",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
\\def\\x{3} % Bán kính trụ lớn
\\pgfmathsetmacro{\\y}{\\x/4} % Bán kính trục bé
\\def\\h{5} % Chiều cao
\\coordinate[label=left:$O$] (O) at (0,0);
\\coordinate[label=right:$A$] (A) at (\\x,0);
\\coordinate[label=above:$S$] (S) at (0,\\h);
\\draw (A) arc (0:-180:{\\x} and {\\y})--(S)--cycle;
\\draw[dashed] (S)--(O)--(A) arc (0:180:{\\x} and {\\y});
\\foreach \\diem in {A,S,O} \\fill (\\diem) circle (1pt);
\\end{tikzpicture}`},{cat:"Khối Tròn Xoay",name:"Khối Nón · Khối Nón Có Khoảng Cách Từ Tâm",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
\\def\\x{3}
\\pgfmathsetmacro{\\y}{\\x/4}
\\def\\h{5}
\\def\\goc{120}
\\coordinate (A1) at (\\x,0);
\\coordinate[label=below left:$O$] (O) at (0,0);
\\coordinate[label=above left:$S$] (S) at (0,\\h);
\\coordinate[label=right:$B$] (A) at (0:{\\x} and {\\y});
\\coordinate[label=below:$A$] (B) at ({\\goc+180}:{\\x} and {\\y});
\\coordinate[label=below right:$I$] (I) at ($(A)!1/2!(B)$);
\\coordinate[label=right:$H$] (H) at ($(S)!1/2!(I)$);
\\draw (B)--(S) (A1) arc (0:-180:{\\x} and {\\y})--(S)--cycle;
\\draw[dashed] (B)--(A)--(S)--(O)--(I)--(S) (O)--(H) (A1) arc (0:180:{\\x} and {\\y});
\\foreach \\diem in {A,S,O,I,H,B} \\fill (\\diem) circle (1pt);
\\newcommand{\\gocv}[4][black]{\\draw[#1] ($(#3)!5pt!(#2)$)--($(#3)!2!($($(#3)!5pt!(#2)$)!.5!($(#3)!5pt!(#4)$)$)$)--($(#3)!5pt!(#4)$);}
\\gocv{O}{H}{I}\\gocv{O}{I}{A}
\\end{tikzpicture}`},{cat:"Khối Tròn Xoay",name:"Khối Nón · Sợi dây quanh nón",code:`\\documentclass[11pt,a4paper,openany]{extbook}
\\usepackage[utf8]{vietnam}
\\usepackage{tikz,tikz-3dplot,tkz-tab,tkz-linknodes}
\\usepackage{xcolor}
\\begin{document}
\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
\\def\\x{3}
\\pgfmathsetmacro{\\y}{\\x/4}
\\def\\h{6}
\\coordinate (O) at (0,0);
\\coordinate(A) at (\\x,0);
\\coordinate[label=above:$S$] (S) at (0,\\h);
\\coordinate (I) at ($(0,0)+(235:\\x cm and \\y cm)$);
\\fill (I) circle (1.5pt) node[below left]{$A$};
\\coordinate (J) at ($(0,0)+(180:\\x cm and \\y cm)$);
\\coordinate (P) at ($(S)!3.65/4!(J)$);
\\draw (A) arc (0:-180:{\\x} and {\\y})--(S)--cycle (S)--(I);
\\draw[dashed] (A) arc (0:180:{\\x} and {\\y});
\\foreach \\diem in {S,I,O,J} \\fill (\\diem) circle (1pt);
\\draw[red] (I) to[out=-200,in=-100] (P);
\\begin{scope}[shift={(0+0.15,1.5)}, scale=.813,rotate=-8,xscale=0.93]
\\draw[red] (\\x,0) arc (0:-180:{\\x} and {\\y});
\\end{scope}
\\begin{scope}[shift={(0+0.1,3)}, scale=.54,rotate=-8,xscale=0.93]
\\draw[red] (\\x,0) arc (0:-180:{\\x} and {\\y});
\\end{scope}
\\begin{scope}[shift={(0.05,4.5)}, scale=.27,rotate=-8,xscale=0.93]
\\draw[red] (\\x,0) arc (0:-180:{\\x} and {\\y});
\\end{scope}
\\begin{scope}[shift={(0.025,5.85)}, scale=.025,rotate=-8,xscale=0.93]
\\draw[red] (\\x,0) arc (0:-180:{\\x} and {\\y});
\\end{scope}
\\draw[blue,dashed] (A) arc (0:180:{\\x} and {\\y});
\\begin{scope}[shift={(-0.15,.85)}, scale=.85,rotate=8]
\\draw[blue,dashed] (\\x,0) arc (0:180:{\\x} and {\\y});
\\end{scope}
\\begin{scope}[shift={(-0.235,2.3)}, scale=.635,rotate=14]
\\draw[blue,dashed] (\\x,0) arc (0:180:{\\x} and {\\y/1.2});
\\end{scope}
\\begin{scope}[shift={(-0.3,3.85)}, scale=.435,rotate=30,xscale=0.94]
\\draw[blue,dashed] (\\x,0) arc (0:180:{\\x} and {\\y/1.2});
\\end{scope}
\\begin{scope}[shift={(-0.32,5.2)}, scale=.25,rotate=60,xscale=0.94]
\\draw[blue,dashed] (\\x,0) arc (0:180:{\\x} and {\\y/3});
\\end{scope}
\\foreach \\x/\\k in {D/1,C/2,B/3} {
\\coordinate (P\\k) at ($(S)!\\k/4.13!(I)$);
\\fill (P\\k) circle (1pt) node[below left]{$\\x$};}
\\end{tikzpicture}
\\end{document}`},{cat:"Khối Tròn Xoay",name:"Khối Trụ · Khối Trụ",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
\\def\\x{2.5} % Bán kính trụ lớn
\\pgfmathsetmacro{\\y}{\\x/4} % Bán kính trục bé
\\def\\h{5} % Chiều cao
\\coordinate[label=right:$A$] (A) at (\\x,0);
\\coordinate[label=left:$O$] (O) at (0,0);
\\coordinate[label=right:$A'$] (A') at ($(A)+(90:\\h)$);
\\coordinate[label=left:$O'$] (O') at ($(O)+(90:\\h)$);
\\draw (A) arc (0:-180:{\\x} and {\\y})--($(A')!2!(O')$) arc (180:0:{\\x} and {\\y}) arc (0:-180:{\\x} and {\\y}) (A)--(A')--(O');
\\draw[dashed] (O')--(O)--(A) arc (0:180:{\\x} and {\\y});
\\foreach \\diem in {A,A',O,O'} \\fill (\\diem) circle (1pt);
\\end{tikzpicture}`},{cat:"Khối Tròn Xoay",name:"Khối Cầu · Khối Cầu",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
\\def\\R{2.5} % Bán kính
\\coordinate[label=left:$O$] (O) at (0,0);
\\coordinate[label=right:$A$] (A) at (\\R,0);
\\draw (O) circle (\\R) (A) arc (0:-180: {\\R} and {\\R/3});
\\draw[dashed] (O)--(A) arc (0:180: {\\R} and {\\R/3});
\\foreach \\diem in {A,O} \\fill (\\diem) circle (1pt);
\\end{tikzpicture}`},{cat:"Khối Tròn Xoay",name:"Khối Cầu · Mặt phẳng không cắt mặt cầu",code:`\\begin{tikzpicture}[line join=round, line cap=round,thick]
\\def\\R{5}
\\def\\h{2}
\\pgfmathsetmacro\\a{sqrt(\\R^2-\\h^2)}
\\def\\b{0.6}
\\coordinate (O) at (0,0);
\\coordinate (I) at ($(O)-(0,\\h)$);
\\coordinate (A) at ($(I)-(\\a,0)$);
\\draw[dashed,thin] (A) arc (180:0:\\a cm and \\b cm) (O)--(I);
\\draw (O) circle (\\R cm)
(A) arc (-180:0:\\a cm and \\b cm);
\\foreach \\i/\\g in {I/-90,O/90}{\\draw[fill=white](\\i) circle (1.5pt) ($(\\i)+(\\g:3mm)$) node[scale=1]{$\\i$};}
\\end{tikzpicture}`},{cat:"Khối Tròn Xoay",name:"Khối Cầu · Mặt phẳng tiếp xúc mặt cầu",code:`\\begin{tikzpicture}[declare function={%
R=2;lambda=0;theta=65;
a=117.5;x(\\a)=r*cos(\\a);y(\\a)=r*sin(\\a);
r=R*cos(lambda);h=-R*sin(lambda);
z=asin(h/r*cot(theta));},
font=\\small,line join=round,scale=0.8]
\\tdplotsetmaincoords{theta}{0}
\\draw(0,0) coordinate(O) circle(R);
\\begin{scope}[smooth,tdplot_main_coords]
\\draw[dashed] 
(0,0,0) coordinate(O)
({x(a)},{y(a)},h) coordinate(A)
({-x(a)},{-y(a)},h) coordinate(B)
plot[rotate=102,domain=z:180-z]({x(\\x)},{y(\\x)},h)
plot[domain=z:180-z]({x(\\x)},{y(\\x)},h);
\\draw plot[rotate=102,domain=z:-180-z]({x(\\x)},{y(\\x)},h)
plot[domain=z:-180-z]({x(\\x)},{y(\\x)},h);
\\end{scope}
\\foreach \\t/\\g in{O/50}{
\\shade[ball color=black](\\t) circle(1.5pt) node[shift={(\\g:8pt)}]{$\\t$};}
\\path(-R,-0.55*R) coordinate(m)
(R+0.8,-0.55*R) coordinate(n)
(R,-1.3*R) coordinate(p)
($(m)+(p)-(n)$) coordinate(q);
\\path[name path=aaa](O) circle(R);
\\path[name path=bbb](m)--(n);
\\path[name intersections={of=aaa and bbb}]
coordinate(i) at(intersection-1)
coordinate(j) at(intersection-2);
\\begin{scope}[smooth,tdplot_main_coords]
\\draw(0,0,-R) coordinate(H)
(m)--(i)(j)--(n)--(p)--(q)--(m);
\\draw[dashed](H)--(O)(i)--(j);
\\path(q) pic[draw,angle radius=14]{angle=p--q--m}node[shift={(29:9pt)}]{$P$};
\\end{scope}
\\shade[ball color=black](H) circle(1.5pt) node[shift={(30:8pt)}]{$H$};
%
ode at(H)[below=1cm]{\\textit{có $1$ điểm chung}};
\\end{tikzpicture}`},{cat:"Khối Tròn Xoay",name:"Khối Cầu · Mặt phẳng cắt mặt cầu",code:`\\begin{tikzpicture}[scale=1,line width=0.5pt, font=\\footnotesize, line join=round, line cap=round, >=stealth]
\\draw[fill=black](0,0)coordinate(I) circle(1pt) node[above left]{$O$};
\\draw[fill=black](0,-0.9)coordinate(H) circle(1pt);
\\node at(0,-0.9)[left]{$H$};
\\draw[dashed](0,0)--(0,-0.9)--(1,-1.3)coordinate(M)--(0,0);
\\node at(0.83,-0.7){$R$};
\\node at(0.4,-1.23){$r$};
\\draw(1.61,-1.01) arc[radius=1.9, start angle=-32.1, end angle=212];
\\draw(-1.164,-1.5) arc[radius=1.9, start angle=-127.9, end angle=-52];
\\draw[dashed](-1.61,-1.01) arc[radius=1.9, start angle=212, end angle=232.1];
\\draw[dashed](1.61,-1.01) arc[radius=1.9, start angle=-32.1, end angle=-52];
\\coordinate(A) at(-2.7,-1.5);
\\coordinate(B) at(-1.7,-0.3);
\\coordinate(C) at(2.6,-0.3);
\\coordinate(D) at($(A)+(C)-(B)$);
\\draw(-1.84,-0.47)--(A)--(D)--(C)--(1.87,-0.3);
\\draw[dashed](-1.84,-0.47)--(B)--(1.87,-0.3);
\\draw[dashed](-1.64,-0.9)..controls(-1.57,-0.2) and(1.57,-0.2)..(1.64,-0.9);
\\draw(-1.64,-0.9)..controls(-1.57,-1.6) and(1.57,-1.6)..(1.64,-0.9);
\\node at(-2.25,-1.3){$P$};
\\node at(-1.9,1.3){$(S)$};
\\draw(-2.1,-1.5)..controls(-1.95,-1.1)..(-2.34,-1.05);
%
ode at(H)[below=1.2cm]{\\textit{có vô số điểm chung}};
\\end{tikzpicture}`},{cat:"Khối Tròn Xoay",name:"Khối Cầu · 2 Elip trong cầu",code:`\\begin{tikzpicture}[scale=1, font=\\footnotesize, line join=round, line cap=round, >=stealth]
\\def\\R{2.5}
\\coordinate(O) at (0,0);
\\coordinate(A) at (\\R,0);
\\draw (O) circle (\\R) (A) arc (0:-180: {\\R} and {\\R/3});
\\draw[dashed] (O)--(A)node[midway,above]{$5$ dm} arc (0:180: {\\R} and {\\R/3});
\\coordinate (C) at ($(0,0)+(90:\\R cm)$);
\\coordinate (D) at ($(0,0)+(-90:\\R cm)$);
\\fill (0,1.76) circle (1pt);
\\fill (0,-1.76) circle (1pt);
\\draw[dashed] (O)--(0,1.76)node[midway,above left]{$3$ dm}--(C);
\\draw[dashed] (O)--(0,-1.76)node[midway,above left]{$3$ dm}--(D);
\\coordinate (M) at ($(0,0)+(45:\\R cm)$);
\\draw[dashed] (M) arc (0:180:1.76cm and .125cm);
\\draw (M) arc (0:-180:1.76cm and .125cm);
\\coordinate (K) at ($(0,0)+(-45:\\R cm)$);
\\draw[dashed] (K) arc (0:180:1.76cm and .125cm);
\\draw (K) arc (0:-180:1.76cm and .125cm);
\\foreach \\diem in {A,M,O,C,D} \\fill (\\diem) circle (1pt);
\\end{tikzpicture}`},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Fill 1 điểm",code:"\\fill (0,0) circle (1pt) node[above]{$O$}; % Vẽ một điểm tại tọa độ (0,0) với kích thước nhỏ (1pt) và gắn nhãn 'O' phía trên điểm."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Fill nhiều điểm",code:"\\foreach \\x in {-3,...,10} \\fill (\\x,0) node[above]{\\x} circle (1pt); % Vẽ nhiều điểm trên trục x từ -3 đến 10, mỗi điểm có nhãn phía trên."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Patch điểm có vòng tròn ngoài",code:"\\path (-1,0) node[circle,draw,inner sep=2pt] (S1) {$ S_1 $}; % Vẽ một điểm tại tọa độ (-1,0) với vòng tròn bao quanh và gắn nhãn 'S1'."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm vị tự",code:"\\coordinate (M) at ($(A)!0.5!(B)$); % Định nghĩa điểm M là trung điểm của đoạn thẳng AB."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm vị tự và quay",code:"\\coordinate (B1) at ($(A)!1!60:(B)$); % Định nghĩa điểm B1 là điểm quay của B quanh A một góc 60 độ."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm thuộc Elip",code:"\\coordinate (A) at ($(0,0)+(30:3cm and 1cm)$); % Định nghĩa điểm A trên elip với bán kính ngang 3cm và bán kính dọc 1cm, góc 30 độ từ tâm."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm thuộc đường tròn",code:"\\coordinate (A) at ($(0,0)+(30:3cm)$); % Định nghĩa điểm A trên đường tròn bán kính 3cm, góc 30 độ từ tâm."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Định nghĩa điểm",code:"\\coordinate[label=below left:$A$] (A) at (0,0); % Định nghĩa điểm A tại tọa độ (0,0) với nhãn phía dưới bên trái."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm có đường kính lớn",code:"\\fill (1,1) circle (3pt) node[below]{$B$}; % Vẽ một điểm tại tọa độ (1,1) với kích thước lớn hơn (3pt) và gắn nhãn 'B' phía dưới điểm."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm trên đoạn thẳng chia đoạn tỉ lệ",code:"\\coordinate (C) at ($(A)!0.3!(B)$); % Định nghĩa điểm C chia đoạn AB theo tỉ lệ 3:7."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm ở góc phần tư",code:"\\coordinate (D) at (2,2); % Định nghĩa điểm D tại tọa độ (2,2) trong góc phần tư thứ nhất."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm có nhãn nghiêng",code:"\\node[above right,rotate=45] at (3,3) {E}; % Định nghĩa điểm E tại tọa độ (3,3) với nhãn nghiêng 45 độ."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm có màu sắc",code:"\\fill[red] (4,4) circle (2pt) node[below]{$F$}; % Vẽ một điểm tại tọa độ (4,4) với kích thước 2pt, màu đỏ và gắn nhãn 'F' phía dưới điểm."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm di chuyển được",code:"\\node[draw,circle,inner sep=1pt] (G) at (5,5) {G}; % Vẽ một điểm tại tọa độ (5,5) với vòng tròn bao quanh và gắn nhãn 'G'."},{cat:"Các lệnh cơ bản",name:"Các loại điểm · Điểm dạng mũi tên",code:"\\draw[->] (0,0) -- (6,6) node[above]{$H$}; % Vẽ một mũi tên từ gốc tọa độ (0,0) đến điểm (6,6) và gắn nhãn 'H' phía trên."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường thẳng",code:"\\draw (0,0) -- (2,2); % Vẽ một đường thẳng từ điểm (0,0) đến điểm (2,2)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường gấp khúc",code:"\\draw (0,0) -- (1,2) -- (2,0); % Vẽ một đường gấp khúc đi qua các điểm (0,0), (1,2) và (2,0)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường cong bậc hai (parabola)",code:"\\draw (0,0) parabola (2,2); % Vẽ một đường cong parabol từ điểm (0,0) đến điểm (2,2)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường cong Bezier",code:"\\draw (0,0) .. controls (1,2) and (2,1) .. (3,3); % Vẽ một đường cong Bezier từ điểm (0,0) đến điểm (3,3) với các điểm kiểm soát (1,2) và (2,1)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường tròn",code:"\\draw (0,0) circle (2cm); % Vẽ một đường tròn với tâm tại điểm (0,0) và bán kính 2cm."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Cung tròn",code:"\\draw (0,0) arc (0:180:2cm); % Vẽ một cung tròn từ góc 0 độ đến 180 độ với bán kính 2cm."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường Elip",code:"\\draw (0,0) ellipse (3cm and 1.5cm); % Vẽ một elip với bán trục ngang 3cm và bán trục dọc 1.5cm."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Elip nghiêng",code:"\\draw[rotate around={30:(0,0)}] (0,0) ellipse (3cm and 1.5cm); % Vẽ một elip nghiêng với bán trục ngang 3cm và bán trục dọc 1.5cm, nghiêng 30 độ quanh tâm."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường cong bậc ba (cubic Bezier)",code:"\\draw (0,0) .. controls (1,2) and (3,2) .. (4,0); % Vẽ một đường cong bậc ba từ điểm (0,0) đến điểm (4,0) với các điểm kiểm soát (1,2) và (3,2)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường cong bậc bốn (quartic Bezier)",code:"\\draw (0,0) .. controls (1,2) and (2,2) .. (3,0) .. controls (4,-2) and (5,-2) .. (6,0); % Vẽ một đường cong bậc bốn từ điểm (0,0) đến điểm (6,0) với các điểm kiểm soát (1,2), (2,2), (4,-2) và (5,-2)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường cong đóng",code:"\\draw (0,0) .. controls (1,2) and (2,2) .. (3,0) -- cycle; % Vẽ một đường cong đóng từ điểm (0,0) đến điểm (3,0) và quay lại điểm ban đầu."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường cong bẻ",code:"\\draw (0,0) parabola bend (1.5,2) (3,0); % Vẽ đường cong parabol đi qua (0,0), đỉnh bẻ tại (1.5,2) và kết thúc tại (3,0)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường đứt",code:"\\draw[dashed] (0,0) -- (2,2); % Vẽ một đường thẳng đứt từ điểm (0,0) đến điểm (2,2)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường liền",code:"\\draw[solid] (0,0) -- (2,2); % Vẽ một đường thẳng liền từ điểm (0,0) đến điểm (2,2)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Đường cong dạng parabol bẻ",code:"\\draw (0,0) parabola bend (1,2) (2,0); % Vẽ một đường cong parabol từ điểm (0,0) bẻ tại (1,2) và đến điểm (2,0)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Bend left",code:"\\draw (0,0) to[bend left] (2,2); % Vẽ một đường cong bẻ trái từ điểm (0,0) đến điểm (2,2)."},{cat:"Các lệnh cơ bản",name:"Các loại đường cong · Bend right",code:"\\draw (0,0) to[bend right] (2,2); % Vẽ một đường cong bẻ phải từ điểm (0,0) đến điểm (2,2)."},{cat:"Các lệnh cơ bản",name:"Trục Số · Gạch đứng",code:"\\path[pattern=vertical lines] (-4,-3pt) rectangle (-2,3pt); % Tô màu vùng từ -4 đến -2 bằng các đường gạch đứng."},{cat:"Các lệnh cơ bản",name:"Trục Số · Trục Số",code:"\\draw[->] (-4,0) -- (4,0); % Vẽ trục số đơn giản với mũi tên chỉ hướng từ -4 đến 4."},{cat:"Các lệnh cơ bản",name:"Trục Số · Gạch chéo phải",code:"\\path[pattern=north east lines] (-4,-3pt) rectangle (-2,3pt); % Tô màu vùng từ -4 đến -2 bằng các đường gạch chéo hướng đông bắc."},{cat:"Các lệnh cơ bản",name:"Trục Số · Gạch chéo trái",code:"\\path[pattern=north west lines] (1,-3pt) rectangle (4,3pt); % Tô màu vùng từ 1 đến 4 bằng các đường gạch chéo hướng tây bắc."},{cat:"Các lệnh cơ bản",name:"Trục Số · Trục Số với dấu )",code:`\\draw[->] (-4,0) -- (4,0); % Vẽ trục số đơn giản với mũi tên chỉ hướng từ -4 đến 4.
\\node at (4,0) [right] {)}; % Thêm dấu ) tại đầu mút phải.`},{cat:"Các lệnh cơ bản",name:"Trục Số · Trục Số với dấu ]",code:`\\draw[->] (-4,0) -- (4,0); % Vẽ trục số đơn giản với mũi tên chỉ hướng từ -4 đến 4.
\\node at (4,0) [right] {]}; % Thêm dấu ] tại đầu mút phải.`},{cat:"Các lệnh cơ bản",name:"Trục Số · Trục Số với dấu (",code:`\\draw[->] (-4,0) -- (4,0); % Vẽ trục số đơn giản với mũi tên chỉ hướng từ -4 đến 4.
\\node at (-4,0) [left] {(}; % Thêm dấu ( tại đầu mút trái.`},{cat:"Các lệnh cơ bản",name:"Trục Số · Trục Số với dấu [",code:`\\draw[->] (-4,0) -- (4,0); % Vẽ trục số đơn giản với mũi tên chỉ hướng từ -4 đến 4.
\\node at (-4,0) [left] {[}; % Thêm dấu [ tại đầu mút trái.`},{cat:"Các lệnh cơ bản",name:"Ký Hiệu Góc · Đánh dấu góc theo clip",code:`\\clip (A) -- (B) -- (C); % Cắt hình theo tam giác ABC.
\\draw (B) circle (1cm); % Vẽ đường tròn bán kính 1cm với tâm tại điểm B.
\\draw ($(B)+(0.25,0)$) node[above right]{$(P)$}; % Thêm ký hiệu P tại vị trí dịch từ điểm B.`},{cat:"Các lệnh cơ bản",name:"Ký Hiệu Góc · Ký hiệu vuông theo hbh",code:`\\def\\t{.15} \\def\\g{90} % Định nghĩa khoảng cách t và góc g.
\\draw (H) -- ++(\\g:\\t) -- ++(0:\\t) -- ++(-\\g:\\t); % Vẽ ký hiệu góc vuông tại điểm H.`},{cat:"Các lệnh cơ bản",name:"Ký Hiệu Góc · Vẽ góc vuông",code:`\\providecommand{\\gocv}[4][black]{\\draw[#1] ($(#3)!5pt!(#2)$) -- ($(#3)!2!($($(#3)!5pt!(#2)$)!.5!($(#3)!5pt!(#4)$)$)$) -- ($(#3)!5pt!(#4)$);} % Định nghĩa lệnh vẽ góc vuông với màu sắc tùy chọn.
\\coordinate (A) at (0,0);
\\coordinate (B) at (3,0);
\\coordinate (C) at (0,2);
\\draw (B) -- (A) -- (C);
\\gocv{B}{A}{C} % Sử dụng lệnh để vẽ góc vuông BAC.`},{cat:"Các lệnh cơ bản",name:"Ký Hiệu Góc · Ký hiệu góc vuông AHD",code:`\\coordinate (start) at ($(H)!5pt!(A)$); % Định nghĩa điểm bắt đầu tại H dịch 5pt về phía A.
\\coordinate (middle) at ($(H)!2!($($(H)!5pt!(A)$)!.5!($(H)!5pt!(D)$)$)$); % Định nghĩa điểm giữa tại trung điểm của đoạn nối H đến D.
\\coordinate (end) at ($(H)!5pt!(D)$); % Định nghĩa điểm kết thúc tại H dịch 5pt về phía D.
\\draw[black] (start) -- (middle) -- (end); % Vẽ ký hiệu góc vuông AHD với ba đoạn thẳng từ start đến middle và end.`},{cat:"Các lệnh cơ bản",name:"Ký Hiệu Góc · Ký hiệu góc vuông ABC",code:"\\draw[thin] ($(B)!0.2cm!(A)$) -- ($($(B)!0.2cm!(A)$) + ($(B)!0.2cm!(C)$) - (B)$) -- ($(B)!0.2cm!(C)$);"},{cat:"Các loại Bảng",name:"Bảng Gạch Chéo",code:`\\begin{tikzpicture}
	% Kích thước cột và hàng
	\\def\\colA{4.5cm}  % Cột đầu tiên rộng hơn
	\\def\\colB{2.5cm}  % Cột thứ hai
	\\def\\colC{2.5cm}  % Cột thứ ba
	\\def\\rowH{1cm}    % Chiều cao của mỗi hàng
	
	% Vẽ các đường bao ngoài bảng
	\\draw (0,0) rectangle (\\colA+\\colB+\\colC,-3*\\rowH);
	
	% Vẽ các đường cột dọc
	\\draw (\\colA,0) -- (\\colA,-3*\\rowH);
	\\draw (\\colA+\\colB,0) -- (\\colA+\\colB,-3*\\rowH);
	
	% Vẽ các đường hàng ngang
	\\draw (0,-\\rowH) -- (\\colA+\\colB+\\colC,-\\rowH);
	\\draw (0,-2*\\rowH) -- (\\colA+\\colB+\\colC,-2*\\rowH);
	
	% Đường gạch chéo dấu huyền trong ô đầu tiên
	\\draw (0,0) -- (\\colA,-\\rowH);

	% Điền nội dung
	\\node [anchor=north west] at (0.2,-0.2) {Thi lực};
	\\node [anchor=south east] at (\\colA-0.2,-\\rowH+0.2) { };
	
	\\node at (\\colA + 0.5*\\colB, -0.5*\\rowH) {Nữ};
	\\node at (\\colA + \\colB + 0.5*\\colC, -0.5*\\rowH) {Nam};
	\\node at (3.35, -.35) {Giới tính};
	\\node[anchor=west] at (0.2, -1.5*\\rowH) {Có tật khúc xạ};
	\\node[anchor=west] at (0.2, -2.5*\\rowH) {Không có tật khúc xạ};
	
	\\node at (\\colA + 0.5*\\colB, -1.5*\\rowH) {47};
	\\node at (\\colA + \\colB + 0.5*\\colC, -1.5*\\rowH) {42};
	
	\\node at (\\colA + 0.5*\\colB, -2.5*\\rowH) {85};
	\\node at (\\colA + \\colB + 0.5*\\colC, -2.5*\\rowH) {86};
	
\\end{tikzpicture}`},{cat:"Các loại Bảng",name:"Bảng Tabular",code:`\\begin{tabular}{|c|c|c|}
\\hline
A & B & C \\\\
\\hline
1 & 2 & 3 \\\\
\\hline
4 & 5 & 6 \\\\
\\hline
\\end{tabular}`},{cat:"Các loại Bảng",name:"Bảng Tabularx-đều cột",code:`\\begin{tabular}{|>{\\centering\\arraybackslash}p{2cm}|>{\\centering\\arraybackslash}p{2cm}|>{\\centering\\arraybackslash}p{2cm}|}
		\\hline
		A & B & C \\\\
		\\hline
		1 & 2 & 3 \\\\
		\\hline
		4 & 5 & 6 \\\\
		\\hline
	\\end{tabular}`},{cat:"Các loại Bảng",name:"Bảng Longtable-đều cột",code:`\\begin{longtable}{|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|}
		\\hline
		A & B & C \\\\
		\\hline
		1 & 2 & 3456 \\\\
		4 & 5 & 6 \\\\
		7 & 8 & 9 \\\\
		\\hline
	\\end{longtable}`},{cat:"Các loại Bảng",name:"Bảng với ghép dòng",code:`\\begin{longtable}{|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|}
		\\hline
		A & B & C \\\\
		\\hline
		\\multirow{2}{*}{10} & 2 & 356 \\\\
		& 4 & 5 \\\\
		\\hline
		6 & 7 & 8 \\\\
		\\hline
	\\end{longtable}%\\multirow{2}{*}{10}: Gộp hai hàng (2 rows) trong cùng một ô và đặt giá trị 10`},{cat:"Các loại Bảng",name:"Bảng với ghép cột",code:`\\documentclass[11pt,a4paper,openany]{extbook}
\\usepackage[utf8]{vietnam}
\\usepackage{array} % Để sử dụng định dạng cột tùy chỉnh
\\usepackage{longtable} % Sử dụng gói longtable để tạo bảng dài có thể kéo dài qua nhiều trang
\\usepackage{multirow} % Sử dụng gói multirow để gộp các ô trong bảng
\\usepackage{colortbl} % Sử dụng gói colortbl để tô màu các ô trong bảng

\\begin{document}
	\\begin{longtable}{|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|}
	\\hline
	\\multicolumn{2}{|c|}{Ghép Cột} & C \\\\
	\\hline
	1 & 2 & 3 \\\\
	\\hline
	4 & 5 & 6 \\\\
	\\hline
\\end{longtable}
\\end{document}`},{cat:"Các loại Bảng",name:"Bảng với Tô Màu Ô",code:`\\begin{longtable}{|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|}
	\\hline
	\\cellcolor{red} A & B & C \\\\
	\\hline
	1 & \\cellcolor{blue} 2 & 3 \\\\
	\\hline
	4 & 5 & \\cellcolor{green} 6 \\\\
	\\hline
\\end{longtable}`},{cat:"Các loại Bảng",name:"Bảng với Caption",code:`\\documentclass[11pt,a4paper,openany]{extbook}
\\usepackage[utf8]{vietnam}
\\usepackage{array} % Để sử dụng định dạng cột tùy chỉnh
\\usepackage{longtable} % Sử dụng gói longtable để tạo bảng dài có thể kéo dài qua nhiều trang
\\usepackage{multirow} % Sử dụng gói multirow để gộp các ô trong bảng
\\usepackage{colortbl} % Sử dụng gói colortbl để tô màu các ô trong bảng
\\usepackage{xcolor} % Sử dụng gói xcolor để định nghĩa màu sắc
\\usepackage{caption} % Để tùy chỉnh chú thích
% Tùy chỉnh định dạng của chú thích
\\captionsetup[table]{labelformat=empty, labelsep=none}
\\begin{document}
	
	% Tạo bảng với cột có chiều rộng cố định và căn giữa nội dung
	\\begin{longtable}{|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|>{\\centering\\arraybackslash}p{1cm}|}
		\\caption{Bảng 1: Ví dụ các số liệu} \\\\
		\\hline
		\\cellcolor{red} A & B & C \\\\
		\\hline
		1 & \\cellcolor{blue} 2 & 3 \\\\
		\\hline
		4 & 5 & \\cellcolor{green} 6 \\\\
		\\hline
	\\end{longtable}
	
\\end{document}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 2x2t",code:`\\begin{tikzpicture}[
    every node/.style={
        draw=blue, thick,
        rectangle, rounded corners,
        fill=white,
        text=blue, font=\\bfseries,
        align=center, inner sep=10pt
    }
]
    \\node (root) at (0,0) {HD I};
    \\node (A) at (-4,-3) {$...........$\\\\$P({A})$};
    \\node (nA) at (4,-3) {$...........$\\\\$P(\\overline{A})$};
    \\draw[draw=blue, thick, -latex] (root) -- (A);
    \\draw[draw=blue, thick, -latex] (root) -- (nA);
    \\node (AB) at (-6,-6) {$...........$\\\\$P(B|{A})$};
    \\node (nAB) at (-2,-6) {$...........$\\\\$P(\\overline{B}|A)$};   
    \\draw[draw=blue, thick, -latex] (A) -- (AB);
    \\draw[draw=blue, thick, -latex] (A) -- (nAB);
    \\node (nA_B) at (2,-6) {$...........$\\\\$P(B|\\overline{A})$};
    \\node (nA_nB) at (6,-6) {$...........$\\\\$P(\\overline{B}|\\overline{A})$};
    \\draw[draw=blue, thick, -latex] (nA) -- (nA_B);
    \\draw[draw=blue, thick, -latex] (nA) -- (nA_nB);
\\end{tikzpicture}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 2x2x2c",code:`\\begin{tikzpicture}[
    every node/.style={
        draw=blue, thick,
        rectangle, rounded corners,
        fill=white,
        text=blue, font=\\bfseries,
        align=center, inner sep=5pt
    }
]
    % Tần 0: Nút gốc
    \\node (root) at (0,0) {Hành Động I};

    % Tần 1: 2 nút
    \\node (A) at (-6,-3) {$...........$\\\\$P(A)$};
    \\node (nA) at (6,-3) {$...........$\\\\$P(\\overline{A})$};
    \\draw[draw=blue, thick, -latex, bend left=20] (root) to (A);
    \\draw[draw=blue, thick, -latex, bend right=20] (root) to (nA);

    % Tần 2: 4 nút
    % Dưới P(A)
    \\node (AB) at (-9,-6) {$...........$\\\\$P(B|A)$};
    \\node (AnB) at (-3,-6) {$...........$\\\\$P(\\overline{B}|A)$};
    \\draw[draw=blue, thick, -latex, bend left=20] (A) to (AB);
    \\draw[draw=blue, thick, -latex, bend right=20] (A) to (AnB);
    % Dưới P(\\overline{A})
    \\node (nAB) at (3,-6) {$...........$\\\\$P(B|\\overline{A})$};
    \\node (nAnB) at (9,-6) {$...........$\\\\$P(\\overline{B}|\\overline{A})$};
    \\draw[draw=blue, thick, -latex, bend right=-20] (nA) to (nAB);
    \\draw[draw=blue, thick, -latex, bend left=-20] (nA) to (nAnB);

    % Tần 3: 8 nút, dãn cách hợp lý
    % Nhóm dưới P(B|A)
    \\node (AB_C) at (-10.5,-9) {$...........$\\\\$P(C|(A,B))$};
    \\node (AB_nC) at (-7.5,-9) {$...........$\\\\$P(\\overline{C}|(A,B))$};
    \\draw[draw=blue, thick, -latex, bend left=20] (AB) to (AB_C);
    \\draw[draw=blue, thick, -latex, bend right=20] (AB) to (AB_nC);
    
    % Nhóm dưới P(\\overline{B}|A)
    \\node (AnB_C) at (-4.5,-9) {$...........$\\\\$P(C|(A,\\overline{B}))$};
    \\node (AnB_nC) at (-1.5,-9) {$...........$\\\\$P(\\overline{C}|(A,\\overline{B}))$};
    \\draw[draw=blue, thick, -latex, bend left=20] (AnB) to (AnB_C);
    \\draw[draw=blue, thick, -latex, bend right=20] (AnB) to (AnB_nC);
    
    % Nhóm dưới P(B|\\overline{A})
    \\node (nAB_C) at (1.5,-9) {$...........$\\\\$P(C|(\\overline{A},B))$};
    \\node (nAB_nC) at (4.5,-9) {$...........$\\\\$P(\\overline{C}|(\\overline{A},B))$};
    \\draw[draw=blue, thick, -latex, bend left=20] (nAB) to (nAB_C);
    \\draw[draw=blue, thick, -latex, bend right=20] (nAB) to (nAB_nC);
    
    % Nhóm dưới P(\\overline{B}|\\overline{A})
    \\node (nAnB_C) at (7.5,-9) {$...........$\\\\$P(C|(\\overline{A},\\overline{B}))$};
    \\node (nAnB_nC) at (10.5,-9) {$...........$\\\\$P(\\overline{C}|(\\overline{A},\\overline{B}))$};
    \\draw[draw=blue, thick, -latex, bend left=20] (nAnB) to (nAnB_C);
    \\draw[draw=blue, thick, -latex, bend right=20] (nAnB) to (nAnB_nC);
\\end{tikzpicture}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 1",code:`%\\usetikzlibrary{trees}
\\begin{tikzpicture}
		[
		edge from parent fork down,
		level 1/.style={sibling distance=15em, level distance=3em},
		level 2/.style={sibling distance=10em, level distance=3em},
		every node/.style={fill=blue!30, rounded corners},
		edge from parent/.style={draw, -latex}
		]
		\\node {Gốc}
		child {node {A}
			child {node {A.1}}
			child {node {A.2} edge from parent[->, draw, bend left=15]} }
		child {node {B}
			child {node {B.1}}
			child {node {B.2} edge from parent[->, draw, bend left=15]} }
		child {node {C}
			child {node {C.1}}
			child {node {C.2} edge from parent[->, draw, bend left=15]} };
	\\end{tikzpicture}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 2",code:`%\\usetikzlibrary{trees} %%thêm thư viện này
\\begin{tikzpicture}
	[edge from parent fork down, sibling distance=8em, level distance=3em,
	every node/.style={rounded corners},
	level 1/.style={every node/.style={fill=red!30}, edge from parent/.style={draw, -latex, thick, red!30}},
	level 2/.style={every node/.style={fill=blue!30}, edge from parent/.style={draw, -latex, thick, blue!30}},
	level 3/.style={every node/.style={fill=green!30}, edge from parent/.style={draw, -latex, thick, green!30}}]
	\\node[fill=orange!30] {Tư duy chính} % Màu cho node gốc
	child {node {Ý tưởng 1}
		child {node {Chi tiết 1.1}}
		child {node {Chi tiết 1.2}}}
	child {node {Ý tưởng 2}
		child {node {Chi tiết 2.1}}
		child {node {Chi tiết 2.2}}}
	child {node {Ý tưởng 3}
		child {node {Chi tiết 3.1}}
		child {node {Chi tiết 3.2}}};
\\end{tikzpicture}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 3",code:`\\usetikzlibrary{trees, positioning}
\\begin{tikzpicture}[
	every node/.style={circle, draw, minimum size=1cm, fill=blue!30},
	level 1/.style={sibling distance=6cm, level distance=3cm}, % Điều chỉnh khoảng cách cấp 1
	level 2/.style={sibling distance=3cm, level distance=3cm}, % Điều chỉnh khoảng cách cấp 2
	edge from parent/.style={draw, -latex}]
	% Root node
	\\node[fill=red!30] (root) {Gốc}
	% First level nodes
	child {node[fill=blue!30] (idea1) {A}
		child {node[fill=green!30] {A.1}}
		child {node[fill=green!30] {A.2}}}
	child {node[fill=blue!30] (idea2) {B}
		child {node[fill=green!30] {B.1}}
		child {node[fill=green!30] {B.2}}};
\\end{tikzpicture}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 4",code:`%%\\usetikzlibrary{trees}
	\\begin{center}
	\\begin{tikzpicture}[scale=0.65,
		every node/.style={circle, draw, minimum size=1cm, fill=blue!30},
		level 1/.style={sibling distance=12cm, level distance=3cm}, % Điều chỉnh khoảng cách cấp 1
		level 2/.style={sibling distance=6cm, level distance=3cm}, % Điều chỉnh khoảng cách cấp 2
		level 3/.style={sibling distance=3cm, level distance=3cm}, % Điều chỉnh khoảng cách cấp 3
		edge from parent/.style={draw, -latex}]
		% Root node
		\\node[fill=red!30] (root) {Gốc}
		% First level nodes
		child {node[fill=blue!30] (idea1) {A}
			child {node[fill=green!30] {A.1}
				child {node[fill=yellow!30] {A.1.1}}
				child {node[fill=yellow!30] {A.1.2}}}
			child {node[fill=green!30] {A.2}
				child {node[fill=yellow!30] {A.2.1}}
				child {node[fill=yellow!30] {A.2.2}}}}
		child {node[fill=blue!30] (idea2) {B}
			child {node[fill=green!30] {B.1}
				child {node[fill=yellow!30] {B.1.1}}
				child {node[fill=yellow!30] {B.1.2}}}
			child {node[fill=green!30] {B.2}
				child {node[fill=yellow!30] {B.2.1}}
				child {node[fill=yellow!30] {B.2.2}}}};
	\\end{tikzpicture}
	\\end{center}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 5",code:`\\begin{tikzpicture}
		% Node styles
		\\tikzstyle{main node} = [circle, draw, fill=blue!30]
		\\tikzstyle{branch node} = [circle, draw, fill=green!30]
		\\tikzstyle{leaf node} = [circle, draw, fill=red!30]
		
		% Central node
		\\node[main node] (0) {Tư duy chính};
		
		% First level nodes
		\\foreach \\i in {1,2,3} {
			\\node[branch node] (a\\i) at (120*\\i-90:3cm) {Ý tưởng \\i};
			\\draw[->] (0) -- (a\\i);
		}
		
		% Second level nodes
		\\foreach \\i/\\j in {1/1,1/2,2/1,2/2,3/1,3/2} {
			\\node[leaf node] (b\\i\\j) at (120*\\i-90 + 40*\\j-20:5cm) {Chi tiết \\i.\\j};
			\\draw[->] (a\\i) -- (b\\i\\j);
		}
	\\end{tikzpicture}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 6",code:`\\begin{tikzpicture}
		[
		grow=south,
		level 1/.style={sibling distance=15em, level distance=10em},
		level 2/.style={sibling distance=10em, level distance=10em},
		level 3/.style={sibling distance=6em, level distance=8em},
		every node/.style={fill=blue!30, rounded corners},
		edge from parent/.style={draw, -latex}
		]
		\\node {Gốc}
		child {node {Gốc A}
			child {node {A.1}}
			child {node {A.2} edge from parent[->, draw, bend right=20]} }
		child {node {Gốc B}
			child {node {B.1}}
			child {node {B.2} edge from parent[->, draw, bend right=20]} }
		child {node {Gốc C}
			child {node {C.1}}
			child {node {C.2} edge from parent[->, draw, bend right=20]} };
	\\end{tikzpicture}`},{cat:"Các loại sơ đồ tư duy",name:"Sơ đồ cây 7",code:`\\begin{tikzpicture}
		[
		grow=east,
		level 1/.style={sibling distance=15em, level distance=10em},
		level 2/.style={sibling distance=10em, level distance=10em},
		level 3/.style={sibling distance=6em, level distance=8em},
		every node/.style={fill=blue!30, rounded corners},
		edge from parent/.style={draw, -latex}
		]
		\\node {Gốc}
		child {node {Gốc A}
			child {node {A.1}}
			child {node {A.2} edge from parent[->, draw, bend left=20]} }
		child {node {Gốc B}
			child {node {B.1}}
			child {node {B.2} edge from parent[->, draw, bend left=20]} }
		child {node {Gốc C}
			child {node {C.1}}
			child {node {C.2} edge from parent[->, draw, bend left=20]} };
	\\end{tikzpicture}`}];export{t as L};
