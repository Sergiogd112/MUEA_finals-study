# Elements Resistents en l'Aeronàutica

<p>Aquí no hay examen escrito: el 20 de enero se defiende oralmente cada uno de los tres trabajos. Repasa la teoría que usa cada uno y practica en voz alta las preguntas abiertas.</p>

## Introducción e idealización

<p>Antes de calcular nada hay que decidir <em>qué modelo</em> representa cada pieza del avión. Este tema fija el
problema estructural y el vocabulario que usarás en todo el curso.</p>





<h3>Cargas sobre la estructura</h3>
<p>El avión está cargado por fuerzas de superficie y de volumen:</p>
<ul>
  <li><strong>Peso</strong> de todos los componentes (y de la carga de pago), distribuido según la masa.</li>
  <li><strong>Sustentación</strong> $L$ y <strong>resistencia</strong> $D$: resultantes de la presión y la fricción del aire.</li>
  <li><strong>Empuje</strong> $T$ del motor.</li>
  <li>Cargas de <strong>maniobra y ráfaga</strong> (factor de carga $n = L/W \neq 1$), <strong>presurización</strong> de cabina y <strong>aterrizaje</strong>.</li>
</ul>
<p>En vuelo <strong>horizontal</strong> rectilíneo uniforme, con el empuje alineado con la trayectoria, las fuerzas están en equilibrio con $L = W$ y $T = D$. En un ascenso o descenso uniforme también hay equilibrio, pero el peso tiene componentes en los dos ejes de vuelo. Si las fuerzas no están en equilibrio,
aparece una aceleración de sólido rígido y la estructura soporta además <strong>fuerzas de inercia</strong> $-m\,\mathbf a$
(principio de d'Alembert). El trabajo 2 (ala delta con ráfaga) usa justo esta idea.</p>

<h3>Componentes y su modelo</h3>
<div class="tablewrap">
<table class="data">
  <thead><tr><th>Componente</th><th>Modelo</th><th>Esfuerzos que resiste</th></tr></thead>
  <tbody>
    <tr><td>Cables, tirantes, tubos articulados</td><td><strong>Barra</strong></td><td>Solo axil $N$ (tracción o compresión)</td></tr>
    <tr><td>Largueros (spars), larguerillos (stringers), largueros de fuselaje</td><td><strong>Viga</strong></td><td>Axil, cortante, flexión (y torsión)</td></tr>
    <tr><td>Costillas (ribs), cuadernas (formers), flaps, puntera</td><td><strong>Placa</strong></td><td>Cargas en su plano y flexión de placa</td></tr>
    <tr><td>Revestimiento, estabilizadores</td><td><strong>Lámina (shell)</strong></td><td>Membrana + flexión; en pared delgada, flujo de cortante</td></tr>
  </tbody>
</table>
</div>
<p>Las estructuras reales son <strong>semimonocasco</strong>: un revestimiento delgado rigidizado por larguerillos y cuadernas.
El revestimiento trabaja sobre todo a cortante y los larguerillos absorben la tensión normal de flexión. Esta es la base de la
<a href="#t08">idealización en largueros</a> del tema 8.</p>

<h3>El problema estructural</h3>
<p>Dadas las cargas exteriores, se buscan los <strong>esfuerzos internos</strong>, su distribución y los desplazamientos. Hay que cumplir a la vez:</p>
<ol>
  <li><strong>Equilibrio</strong> (leyes de Newton), en cada nodo y en cada elemento.</li>
  <li><strong>Ecuación constitutiva</strong>: ley de Hooke $\sigma = E\varepsilon$ en material homogéneo, o la ley del laminado en un composite.</li>
  <li><strong>Compatibilidad</strong> y <strong>condiciones de contorno</strong>: desplazamientos impuestos y apoyos.</li>
</ol>
<p>Las hipótesis comunes a todo el curso son <strong>pequeñas deformaciones y pequeños desplazamientos</strong> (el equilibrio
se plantea en la geometría inicial) y <strong>material elástico lineal</strong>. Con ellas, la relación fuerza-desplazamiento es lineal:</p>
$$\mathbf K\,\mathbf u = \mathbf F^{\text{ext}} + \mathbf R .$$

<h3>Métodos de solución</h3>
<ul>
  <li><strong>Analíticos</strong>: equilibrio, métodos de compatibilidad para hiperestáticos, ecuación de la elástica. Útiles para validar.</li>
  <li><strong>Numéricos</strong>: método de los elementos finitos (MEF/FEM). Se divide la estructura en elementos, se calcula la rigidez de cada uno,
  se ensambla y se resuelve. Es lo que programarás en los tres trabajos.</li>
</ul>
<div class="box key">
  <span class="box-title">El esquema general del MEF (se repite en todos los temas)</span>
  <ol>
    <li>Geometría y cargas: nodos, elementos, tablas de conectividad $\mathbf T_n$, $\mathbf T_d$.</li>
    <li>Matrices de rigidez elementales $\mathbf K^e$ (y vectores de fuerza elementales).</li>
    <li>Ensamblaje: $\mathbf K = \sum_e \mathbf K^e$ (cada término a su grado de libertad global).</li>
    <li>Condiciones de contorno, partición y solución: desplazamientos libres y reacciones.</li>
    <li>Postproceso: deformaciones, tensiones y comprobación de pandeo.</li>
  </ol>
</div>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>Justifica por qué un elemento se modela como barra: es esbelto y sus uniones son articuladas, así que no transmite momentos y solo trabaja a axil.</li>
    <li>Distingue equilibrio, compatibilidad y ley constitutiva, y di dónde aparece cada uno en tu código.</li>
    <li>Explica qué supone «pequeños desplazamientos»: el equilibrio se escribe en la geometría sin deformar. Por eso los dibujos de la deformada van <em>amplificados</em>.</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Introduction» (Aerospace Structures) del curso.</p>

## Barras 1D

<p>El caso más simple contiene ya todo el método: rigidez elemental, numeración local y global, ensamblaje,
partición del sistema y cálculo de reacciones.</p>





<h3>Comportamiento de un elemento</h3>
<p>Barra $e$ de área $A^e$, módulo $E^e$, nodos $1$ y $2$ en $x_1^e < x_2^e$, longitud $l^e = x_2^e - x_1^e$.
Con desplazamientos nodales $u_1^e, u_2^e$ el desplazamiento es lineal en $x$, así que la deformación es constante:</p>
$$u^e(x) = u_1^e + \frac{u_2^e-u_1^e}{l^e}(x-x_1^e), \qquad \varepsilon^e = \frac{\partial u}{\partial x} = \frac{u_2^e-u_1^e}{l^e}.$$
<p>Hooke y la definición de axil dan</p>
$$\sigma^e = E^e\varepsilon^e, \qquad p^e = A^e\sigma^e = \frac{A^eE^e}{l^e}\,(u_2^e-u_1^e) = k^e\,(u_2^e-u_1^e).$$
<p>El equilibrio del elemento ($F_1^e + p^e = 0$, $-p^e + F_2^e = 0$) da la relación fuerza-desplazamiento elemental:</p>
$$\begin{bmatrix}F_1^e\\ F_2^e\end{bmatrix} = \underbrace{k^e\begin{bmatrix}1&-1\\-1&1\end{bmatrix}}_{\mathbf K^e}\begin{bmatrix}u_1^e\\ u_2^e\end{bmatrix},\qquad k^e=\frac{A^eE^e}{l^e}.$$
<div class="box key">
  <span class="box-title">Propiedades de $\mathbf K^e$ (y de $\mathbf K$)</span>
  <ul>
    <li><strong>Simétrica</strong>: viene de la ley de Hooke lineal y la teoría de pequeñas deformaciones (reciprocidad de Maxwell-Betti).</li>
    <li><strong>Semidefinida positiva</strong> y <strong>singular</strong>: un desplazamiento de sólido rígido $u_1=u_2$ no produce fuerzas. Las filas suman cero.</li>
    <li>La singularidad de $\mathbf K$ global solo desaparece al imponer condiciones de contorno suficientes.</li>
  </ul>
</div>

<h3>Ensamblaje</h3>
<p>Cada nodo tiene dos numeraciones: <strong>local</strong> (1, 2 dentro del elemento) y <strong>global</strong> (en la estructura).
La compatibilidad dice que los extremos que comparten un nodo global tienen el mismo desplazamiento. El equilibrio de cada nodo dice
que la suma de las fuerzas que el nodo aplica a los extremos de los elementos que concurren en él (las fuerzas $F^e$ de cada elemento) es igual a la fuerza exterior más la reacción. El resultado es</p>
$$\mathbf K = \sum_{e=1}^{n_{el}} \tilde{\mathbf K}^e,\qquad \mathbf K\,\mathbf u = \mathbf F^{\text{ext}} + \mathbf R,$$
<p>donde $\tilde{\mathbf K}^e$ es $\mathbf K^e$ «expandida» con ceros al tamaño global. En código no se expande: se usa la
tabla de grados de libertad $\mathbf T_d$ y se suma <code>KG(Td(e,i),Td(e,j)) += Kel(i,j,e)</code>.</p>

<h3>Partición y solución</h3>
<p>Se separan los grados de libertad <strong>libres</strong> ($L$, desplazamiento desconocido, fuerza conocida) y los <strong>prescritos</strong>
($R$, desplazamiento conocido, reacción desconocida):</p>
$$\begin{bmatrix}\mathbf K_{RR}&\mathbf K_{RL}\\ \mathbf K_{LR}&\mathbf K_{LL}\end{bmatrix}\begin{bmatrix}\mathbf u_R\\ \mathbf u_L\end{bmatrix}=\begin{bmatrix}\mathbf F^{\text{ext}}_R\\ \mathbf F^{\text{ext}}_L\end{bmatrix}+\begin{bmatrix}\mathbf R_R\\ \mathbf 0\end{bmatrix}$$
$$\mathbf u_L = \mathbf K_{LL}^{-1}\left(\mathbf F^{\text{ext}}_L-\mathbf K_{LR}\mathbf u_R\right),\qquad
\mathbf R_R = \mathbf K_{RR}\mathbf u_R + \mathbf K_{RL}\mathbf u_L - \mathbf F^{\text{ext}}_R .$$
<p>Primero se resuelve la segunda fila (solo incógnitas $\mathbf u_L$), y después la primera da las reacciones. Si $\mathbf u_R \neq 0$
(desplazamiento impuesto, como $\delta$ en el trabajo 1), el término $\mathbf K_{LR}\mathbf u_R$ actúa como una carga.</p>
<p>Por último, en cada elemento: $\varepsilon^e = (u_2^e-u_1^e)/l^e$, $\sigma^e = E^e\varepsilon^e$ y $N^e = A^e\sigma^e$.</p>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t02-barras-1d.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<h3>Ejemplo resuelto</h3>
<div class="card">
<p><strong>Enunciado.</strong> Dos barras en serie: la barra 1 (nodos 1–2) tiene $k^{(1)} = 2k$ y la barra 2 (nodos 2–3) tiene $k^{(2)} = k$. El nodo 1 está empotrado,
el nodo 3 tiene un desplazamiento impuesto $u_3 = \Delta$ y en el nodo 2 actúa una fuerza $f_2$. Halla $u_2$, las reacciones y los axiles.</p>
<details class="sol"><summary>Solución</summary>
<p>Ensamblando:</p>
$$\mathbf K = k\begin{bmatrix}2&-2&0\\-2&3&-1\\0&-1&1\end{bmatrix}.$$
<p>El único grado de libertad libre es $u_2$ ($L = \{2\}$, $R=\{1,3\}$):</p>
$$3k\,u_2 = f_2 - (-2k\cdot 0 - k\Delta)\ \Rightarrow\ u_2 = \frac{f_2 + k\Delta}{3k}.$$
<p>Reacciones: $R_1 = -2k\,u_2 = -\tfrac{2}{3}(f_2+k\Delta)$ y $R_3 = -k\,u_2 + k\Delta = \tfrac{2k\Delta - f_2}{3}$.
Comprobación: $R_1 + R_3 + f_2 = 0$ ✓.</p>
<p>Axiles: $N^{(1)} = 2k(u_2-0) = \tfrac{2}{3}(f_2+k\Delta)$ y $N^{(2)} = k(\Delta-u_2) = \tfrac{2k\Delta-f_2}{3}$.</p>
<p>Con $f_2 = 0$ el desplazamiento impuesto se reparte como en un divisor: $u_2 = \Delta/3$, porque la barra más blanda (2) se lleva $2\Delta/3$ del alargamiento total.</p>
</details>
</div>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>¿Por qué $\mathbf K$ es singular antes de imponer apoyos? Porque admite un movimiento de sólido rígido sin fuerzas: $\mathbf K\,[1\ 1\ \dots\ 1]^T = \mathbf 0$.</li>
    <li>¿Qué significa físicamente $K_{ij}$? Es la fuerza en el grado de libertad $i$ cuando $u_j = 1$ y los demás son cero.</li>
    <li>¿Por qué se resuelve primero la fila libre? Porque es la única con todas las incógnitas en un lado. Las reacciones salen después, por sustitución.</li>
    <li>¿Cómo compruebas el resultado? Con el equilibrio global ($\sum R + \sum F^{\text{ext}} = 0$) y con casos simples conocidos.</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Truss structures» (barra 1D) y guía ALG_2DBAR, sección 4.</p>

## Celosías 2D y 3D

<p>Una barra inclinada sigue trabajando solo a axil en su eje local. La matriz de rotación lleva esa rigidez a ejes
globales. Este tema añade además la gestión de los modos de sólido rígido y de las fuerzas de volumen e inercia.</p>





<h3>Ejes locales y matriz de rotación (2D)</h3>
<p>Para la barra $e$ con nodos $1\to 2$: $l^e=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$, $c^e = (x_2-x_1)/l^e$, $s^e=(y_2-y_1)/l^e$.
El eje local $x'$ va del nodo 1 al 2. Los desplazamientos locales se obtienen de los globales con</p>
$$\mathbf u'^e = \mathbf R^e\mathbf u^e,\qquad
\mathbf R^e=\begin{bmatrix} c&s&0&0\\ -s&c&0&0\\ 0&0&c&s\\ 0&0&-s&c\end{bmatrix},\qquad (\mathbf R^e)^{-1}=(\mathbf R^e)^T.$$
<p>En ejes locales solo la dirección axial tiene rigidez: $\mathbf K'^e = \frac{EA}{l}$ en las posiciones $(1,1),(1,3),(3,1),(3,3)$ con signos $+,-,-,+$
y ceros en las filas transversales. Como $\mathbf F^e=\mathbf R^{eT}\mathbf F'^e$ (las fuerzas también rotan),</p>
$$\mathbf K^e = \mathbf R^{eT}\mathbf K'^e\mathbf R^e = \frac{E^eA^e}{l^e}\begin{bmatrix}
c^2&cs&-c^2&-cs\\ cs&s^2&-cs&-s^2\\ -c^2&-cs&c^2&cs\\ -cs&-s^2&cs&s^2\end{bmatrix}.$$
<p>La misma matriz se deduce de la <strong>invariancia del trabajo interno</strong>: $\delta\mathbf u'^T\mathbf F' = \delta\mathbf u^T\mathbf F$ para cualquier desplazamiento virtual.</p>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t03-celosias-2d-3d.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<h3>Caso 3D</h3>
<p>Con el vector unitario $\mathbf n = (\mathbf x_2-\mathbf x_1)/l = (c_x, c_y, c_z)$ (cosenos directores), la matriz de 6×6 es</p>
$$\mathbf K^e = \frac{EA}{l}\begin{bmatrix}\mathbf n\mathbf n^T&-\mathbf n\mathbf n^T\\ -\mathbf n\mathbf n^T&\mathbf n\mathbf n^T\end{bmatrix},$$
<p>que contiene el caso 2D como caso particular. La deformación se calcula proyectando el desplazamiento relativo sobre el eje:</p>
$$\varepsilon^e = \frac{1}{l^e}\,\mathbf n^e\cdot(\mathbf u_2^e-\mathbf u_1^e) = \frac{1}{l^e}[-1\ \ 0\ \ 1\ \ 0]\,\mathbf R^e\mathbf u^e\ \ \text{(2D)},\qquad \sigma^e = E^e\varepsilon^e.$$
<p>Signo: $\sigma>0$ es tracción. Un desplazamiento perpendicular a la barra no cambia su longitud en primer orden (pequeños desplazamientos).</p>

<h3>Singularidad y modos de sólido rígido</h3>
<p>$\mathbf K$ es semidefinida positiva: $\mathbf d^T\mathbf K\mathbf d \ge 0$, y vale cero para los <strong>modos de sólido rígido</strong>
$\mathbf d_{RBM}$, que no deforman ninguna barra. Hay 1 en 1D, 3 en 2D (dos traslaciones y un giro) y 6 en 3D (tres traslaciones y tres giros).</p>
<ul>
  <li><strong>M1. Eliminación de modos</strong>: se prescriben tantos desplazamientos como modos haya, elegidos de forma que impidan
  <em>todos</em> los movimientos rígidos. Por ejemplo, en 2D: un nodo con $u_x=u_y=0$ y otro nodo con el desplazamiento que impide el giro.
  Si las cargas exteriores están <strong>autoequilibradas</strong> (una estructura libre, como un avión en vuelo), distintas elecciones isostáticas dan reacciones nulas, las <strong>mismas tensiones</strong> y desplazamientos que difieren en un movimiento rígido. Si las cargas no están equilibradas, los apoyos son físicos: sus reacciones forman parte del equilibrio y cambiarlos cambia los axiles.</li>
  <li><strong>M2. Inversa generalizada espectral</strong>: si $\mathbf F$ está autoequilibrada (sin componente en los modos rígidos),
  $\mathbf u = \sum_{\lambda_i\neq0}\frac{\mathbf x_i\mathbf x_i^T}{\lambda_i}\mathbf F$ da la solución sin modos rígidos.</li>
</ul>
<div class="box warn">
  <span class="box-title">Cuidado</span>
  <p>Tres apoyos en 2D no bastan si están mal colocados. Por ejemplo, tres apoyos en $x$ dejan libre la traslación en $y$, y dos apoyos en $y$ sobre la misma vertical
  dejan libre un giro. Si el código avisa de que $\mathbf K_{LL}$ es singular (<code>rcond</code> ≈ 0), queda un modo rígido o un <strong>mecanismo</strong> interno.</p>
</div>

<div class="card">
<p><strong>Ejemplo 3D (estructura libre).</strong> Para eliminar los 6 modos rígidos de una celosía espacial libre se pueden prescribir:
nodo A: $u_x=u_y=u_z=0$ (las tres traslaciones); nodo B, sobre el eje $x$ desde A: $u_y=u_z=0$ (giros alrededor de $z$ y de $y$ que pasan por A);
nodo C, fuera de la recta AB: la componente perpendicular al plano ABC (giro alrededor de AB). Comprobación: los 6 desplazamientos rígidos
$\mathbf u = \mathbf a + \boldsymbol\omega\times(\mathbf x-\mathbf x_A)$ quedan anulados solo con $\mathbf a = \boldsymbol\omega = \mathbf 0$. Si A, B y C están alineados,
el giro alrededor de esa recta queda libre y $\mathbf K_{LL}$ es singular.</p>
</div>

<h3>Isostática o hiperestática</h3>
<p>Para una celosía plana con $b$ barras, $r$ grados de libertad prescritos y $n$ nodos:</p>
$$h = b + r - 2n\qquad(\text{3D: } h = b + r - 3n).$$
<ul>
  <li>$h<0$: mecanismo, porque sobran grados de libertad y $\mathbf K_{LL}$ es singular.</li>
  <li>$h=0$ y sin mecanismos: <strong>isostática</strong>. Las fuerzas salen solo del equilibrio y una deformación inicial (térmica) <em>no</em> genera tensiones.</li>
  <li>$h>0$: <strong>hiperestática</strong> de grado $h$. Las fuerzas dependen de las rigideces, y los desplazamientos impuestos o los cambios de temperatura <em>pueden</em> generar tensiones: lo hacen cuando no son compatibles con las coacciones (tema 4).</li>
</ul>
<p>La regla es necesaria pero no suficiente: una celosía con $h\ge0$ puede tener una parte con barras de sobra y otra que sea un mecanismo. La prueba definitiva es el rango de $\mathbf K_{LL}$.</p>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t03-celosias-2d-3d.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<h3>Fuerzas de volumen y de inercia</h3>
<p>El peso propio de una barra ($\rho g A l$) se reparte como fuerzas nodales equivalentes. Con interpolación lineal, la mitad va a cada nodo:</p>
$$\mathbf F_g^e = -\frac{\rho^e g A^e l^e}{2}\begin{bmatrix}1\\1\end{bmatrix}\ \text{(en la dirección de la gravedad)} .$$
<p>Si la estructura acelera como sólido rígido con $\mathbf a$, se trata como un problema <strong>cuasiestático</strong>: se añade la fuerza de
inercia de d'Alembert $-\rho A l\,\mathbf a/2$ en cada nodo. Las cargas exteriores, el peso y la inercia quedan entonces autoequilibradas. Con
un apoyo isostático solo para eliminar modos rígidos, las <strong>reacciones salen nulas</strong>, y eso sirve para comprobar el modelo
(por ejemplo, un cohete con empuje y peso propio, o el ala delta del trabajo 2).</p>

<div class="card">
<p><strong>Ejercicio.</strong> Una celosía triangular con nodos $1(0,0)$, $2(L,0)$, $3(L/2,h)$ tiene las tres barras iguales ($EA$).
El nodo 1 está articulado y el nodo 2 es un apoyo móvil sobre una superficie horizontal ($u_y=0$, $u_x$ libre). En el nodo 3 actúa una carga vertical $-P$. Calcula los axiles.</p>
<details class="sol"><summary>Solución</summary>
<p>Es isostática ($h = 3 + 3 - 6 = 0$), así que basta el equilibrio. Las reacciones verticales son $P/2$ en 1 y en 2. Nudo 3, por simetría,
con barras 1–3 y 2–3 de inclinación $\tan\theta = 2h/L$: $2N\sin\theta = -P$, de donde $N_{13}=N_{23} = -\dfrac{P}{2\sin\theta}$ (compresión). Nudo 1 en $x$:
$N_{12} + N_{13}\cos\theta = 0$, así que $N_{12} = \dfrac{P}{2\tan\theta} = \dfrac{PL}{4h}$ (tracción). Reprodúcelo en el laboratorio con el modelo «Triángulo».</p>
</details>
</div>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>Deduce $\mathbf K^e=\mathbf R^T\mathbf K'\mathbf R$ y explica por qué $\mathbf R^{-1}=\mathbf R^T$: es una rotación, una matriz ortogonal.</li>
    <li>¿Cuántos y qué grados de libertad prescribes en una estructura libre en 2D o en 3D? 3 o 6, elegidos para impedir todo movimiento rígido sin añadir reacciones superfluas.</li>
    <li>¿Por qué las reacciones salen nulas cuando las cargas están autoequilibradas y los apoyos solo eliminan modos rígidos?</li>
    <li>¿Cómo cuentas el grado de hiperestatismo y qué consecuencias tiene para los efectos térmicos?</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Bar element 2D and 3D» (apéndices sobre invariancia del trabajo, singularidad de K y fuerzas de volumen e inercia) y guía ALG_2DBAR.</p>

## Tensión inicial y térmica

<p>Un cambio de temperatura no es una fuerza: es una deformación que la barra «quiere» tener. Que aparezcan tensiones
depende de si la estructura le deja tenerla.</p>





<h3>Deformación y tensión inicial</h3>
<p>Una barra que se calienta $\Delta T$ y está libre se alarga $\varepsilon_0 = \alpha\Delta T$ sin tensión. La tensión depende solo de la parte
<em>mecánica</em> de la deformación:</p>
$$\sigma = E\,(\varepsilon-\varepsilon_0) = E\varepsilon + \sigma_0,\qquad \sigma_0 = -E\,\varepsilon_0 = -E\alpha\Delta T .$$
<p>$\sigma_0$ es la <strong>tensión inicial</strong>: la tensión que tendría la barra si sus extremos estuvieran bloqueados ($\varepsilon = 0$). Al calentar
($\Delta T>0$) es de compresión.</p>

<h3>Fuerzas nodales equivalentes</h3>
<p>El axil de la barra pasa a ser $p^e = k^e(u_2^e-u_1^e) + A^e\sigma_0^e$, y las fuerzas que los nodos aplican a la barra en sus extremos (las fuerzas del elemento) son</p>
$$\begin{bmatrix}F_1^e\\F_2^e\end{bmatrix} = \mathbf K^e\begin{bmatrix}u_1^e\\u_2^e\end{bmatrix} + A^e\sigma_0^e\begin{bmatrix}-1\\1\end{bmatrix}.$$
<p>Al ensamblar, $\mathbf F^{\text{int}} = \mathbf K\mathbf u + \mathbf F_0^{\text{int}}$, y el equilibrio $\mathbf F^{\text{int}} = \mathbf F^{\text{ext}} + \mathbf R$ queda</p>
$$\boxed{\ \mathbf K\mathbf u = \mathbf F^{\text{ext}} - \mathbf F_0^{\text{int}} + \mathbf R\ }$$
<p>El término térmico se pasa al lado de las cargas. En 2D y 3D se rota igual que la rigidez (ALG_2DBAR, sección 3.1):</p>
$$\mathbf f^e = -\mathbf R^{eT}\,\sigma_0^eA^e\begin{bmatrix}-1\\0\\1\\0\end{bmatrix} = \sigma_0^eA^e\begin{bmatrix}c\\s\\-c\\-s\end{bmatrix}.$$
<p>Con $\sigma_0<0$ (calentamiento) estas fuerzas <em>separan</em> los nodos, como haría la barra al dilatarse. Tras resolver, la tensión de cada barra es
$\sigma^e = \sigma_0^e + E^e\varepsilon^e$. No olvides sumar $\sigma_0$: es el error más frecuente.</p>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t04-tension-inicial.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<h3>¿Cuándo hay tensiones térmicas?</h3>
<div class="box key">
  <span class="box-title">Regla</span>
  <p>Una deformación inicial produce tensiones solo si el campo de <strong>dilatación libre es incompatible</strong> con los apoyos o con
  la propia estructura.</p>
  <ul>
    <li><strong>Estructura isostática</strong> ($h=0$): cualquier $\varepsilon_0$ se acomoda sin tensiones; solo cambian los desplazamientos.</li>
    <li><strong>Estructura hiperestática</strong> con un único material y $\Delta T$ uniforme, apoyada solo en un punto (o con apoyos compatibles con la homotecia): se dilata como una homotecia, sin tensiones.</li>
    <li>Dos materiales con distinto $\alpha$ unidos de forma redundante, o apoyos que impiden la dilatación: aparecen tensiones.</li>
  </ul>
</div>
<p>Para comprobarlo en el código: en una estructura <strong>isostática</strong> (también internamente, $h=0$), un $\Delta T$ uniforme
debe dar reacciones nulas <em>y</em> tensiones nulas; si salen tensiones, hay un error de signo en $\mathbf f^e$ o falta sumar $\sigma_0$.
En una estructura con redundancia interna y materiales distintos, en cambio, puede haber tensiones autoequilibradas con reacciones nulas:
ahí la comprobación es comparar con el campo de dilatación libre o con un cálculo independiente.</p>

<div class="card">
<p><strong>Ejercicio (barra compuesta entre paredes).</strong> Dos barras en serie, de longitudes $l_1,l_2$, con $E_1A_1$, $E_2A_2$ y coeficientes $\alpha_1,\alpha_2$,
están entre dos paredes rígidas. Se calientan $\Delta T$. Halla el axil.</p>
<details class="sol"><summary>Solución</summary>
<p>Compatibilidad: el alargamiento total es nulo, $\Delta l_1 + \Delta l_2 = 0$, con $\Delta l_i = \dfrac{N l_i}{E_iA_i} + \alpha_i\Delta T\,l_i$ y el mismo $N$ en las dos barras (equilibrio):</p>
$$N\left(\frac{l_1}{E_1A_1}+\frac{l_2}{E_2A_2}\right) = -\Delta T\,(\alpha_1l_1+\alpha_2l_2)\ \Rightarrow\ N = -\frac{\Delta T(\alpha_1l_1+\alpha_2l_2)}{\frac{l_1}{E_1A_1}+\frac{l_2}{E_2A_2}}.$$
<p>Con una sola barra: $N = -EA\alpha\Delta T$, es decir, $\sigma = \sigma_0$. Por elementos finitos: el nodo intermedio es el único libre y
$(k_1+k_2)u_2 = -(F_{0,2})$ con $F_{0,2} = A_1\sigma_{0,1} - A_2\sigma_{0,2}$, lo que lleva al mismo resultado. Pruébalo en el widget.</p>
</details>
</div>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>¿Por qué $\sigma_0 = -E\alpha\Delta T$ y no $+$? Porque es la tensión con la barra bloqueada, y al calentarse la barra queda comprimida.</li>
    <li>¿Cómo entra la temperatura en el sistema? Como fuerzas nodales equivalentes que se pasan al lado de las cargas, y después hay que sumar $\sigma_0$ en el postproceso.</li>
    <li>¿Por qué una estructura isostática no tiene tensiones térmicas? Porque los axiles se determinan solo por equilibrio, y sin cargas el equilibrio da $N=0$.</li>
    <li>¿Por qué al quitar los desplazamientos impuestos hay que eliminar los modos rígidos? Porque, si no, $\mathbf K_{LL}$ es singular.</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Initial stress and strain» y guía ALG_2DBAR, secciones 3.1 y 5.</p>

## Pandeo de Euler

<p>Una barra comprimida y esbelta puede fallar por inestabilidad con tensiones muy por debajo del límite elástico. Por eso
en los trabajos 1 y 2 toca revisar el pandeo de cada barra comprimida.</p>





<h3>Dos tipos de inestabilidad</h3>
<ol>
  <li><strong>Pandeo global de columna</strong>: la sección no cambia, el eje se curva. Es el modo típico de columnas macizas o de pared gruesa (Euler).</li>
  <li><strong>Pandeo local</strong>: la sección se deforma. Le ocurre a las paredes delgadas y a las placas rigidizadas, como el revestimiento comprimido.</li>
</ol>

<h3>Carga crítica de Euler</h3>
<p>Columna biarticulada de longitud $l$, cargada con $P$ en compresión. En la configuración ligeramente desviada $v(z)$, el momento es
$M = -Pv$, y la ecuación de la elástica $EI\,v'' = M$ queda</p>
$$v'' + \mu^2 v = 0,\qquad \mu^2 = \frac{P}{EI}\ \Rightarrow\ v = A\cos\mu z + B\sin\mu z .$$
<p>Con $v(0)=0$ se obtiene $A=0$, y con $v(l)=0$, $B\sin\mu l=0$. Para que exista solución no trivial ($B\neq0$) hace falta $\mu l=n\pi$:</p>
$$P_{cr,n} = \frac{n^2\pi^2EI}{l^2},\qquad v = B\sin\frac{n\pi z}{l}\quad(B\ \text{indeterminado: equilibrio neutro}).$$
<p>Vale el modo $n=1$, porque al superar la primera carga crítica la columna ya es inestable. Pandea alrededor del eje débil, así que $I$ es el <strong>menor momento principal de inercia</strong>, $I_{\min} = \frac{I_{xx}+I_{yy}}{2}-\sqrt{\left(\frac{I_{xx}-I_{yy}}{2}\right)^2+I_{xy}^2}$. Solo si $x, y$ son ejes principales ($I_{xy}=0$, por ejemplo en secciones con un eje de simetría) se reduce a $\min(I_{xx},I_{yy})$. Hipótesis: pandeo por flexión pura (sin torsión), columna recta y carga centrada:</p>
$$\boxed{\begin{aligned} &P_{cr} = \frac{\pi^2EI}{l_e^2},\qquad \sigma_{cr} = \frac{P_{cr}}{A} = \frac{\pi^2EI}{l_e^2A} = \frac{\pi^2E}{\lambda^2},\\ &\lambda=\frac{l_e}{r},\qquad r=\sqrt{I/A}\end{aligned}}$$

<h3>Longitud efectiva</h3>
<div class="tablewrap">
<table class="data">
<thead><tr><th>Condiciones de extremo</th><th>$l_e/l$</th><th>$P_{cr}$ relativo a biarticulada</th></tr></thead>
<tbody>
<tr><td>Articulada – articulada</td><td>1</td><td>1</td></tr>
<tr><td>Empotrada – libre (ménsula)</td><td>2</td><td>1/4</td></tr>
<tr><td>Empotrada – articulada</td><td>≈ 0,699</td><td>≈ 2,05</td></tr>
<tr><td>Empotrada – empotrada</td><td>0,5</td><td>4</td></tr>
</tbody></table>
</div>
<p>En una celosía, cada barra es <strong>biarticulada</strong> ($l_e = l$): es la fórmula que piden los trabajos 1 y 2,
$\sigma_{cr}=\pi^2EI/(l^2A)$.</p>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t05-pandeo.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<h3>Cómo evaluar el riesgo de pandeo</h3>
<ol>
  <li>Para cada barra <strong>comprimida</strong> ($\sigma<0$), calcula $\sigma_{cr}$ con su $E$, $I$, $A$ y $l$.</li>
  <li>Calcula el factor de seguridad $\text{FS} = \sigma_{cr}/|\sigma|$. Si $\text{FS}<1$, la barra pandea y la solución lineal deja de valer para ella.</li>
  <li>Las barras traccionadas no pandean (los cables, por ejemplo, solo pueden trabajar a tracción).</li>
  <li>Propuestas de mejora: más $I$ con la misma área (tubo de mayor diámetro y pared más delgada), acortar la barra (arriostrarla a mitad, con lo que $\sigma_{cr}$ se multiplica por 4),
  cambiar de material ($E$ mayor) o reducir la carga.</li>
</ol>
<div class="box warn">
  <span class="box-title">Pandeo con muelle (ejemplo de clase)</span>
  <p>Una columna con un muelle lateral de rigidez $k$ en el centro tiene una carga crítica entre la biarticulada ($k=0$) y la de dos tramos de
  longitud $l/2$ ($k\to\infty$, es decir, $4\times$). El muelle «arriostra» la columna. Esta es la idea de las barras de arriostramiento en un diseño real.</p>
</div>

<div class="card">
<p><strong>Ejercicio.</strong> Tubo de aluminio ($E=70$ GPa), $D=20$ mm, $d=16$ mm, biarticulado y de 1,5 m. ¿Qué compresión máxima admite sin pandear?</p>
<details class="sol"><summary>Solución</summary>
<p>$I = \frac{\pi}{64}(D^4-d^4)$, $A = \frac{\pi}{4}(D^2-d^2)$. Numéricamente: $I = 4\,637\ \text{mm}^4$, $A = 113{,}1\ \text{mm}^2$, $r=\sqrt{I/A}=6{,}40$ mm y $\lambda = l/r = 234$.</p>
<p>$P_{cr} = \pi^2EI/l^2 = \pi^2\cdot 70\,000\cdot 4\,637/1\,500^2 = 1\,424\ \text{N}$, $\sigma_{cr} = 12{,}6$ MPa. Es muy bajo frente al límite elástico del aluminio:
manda el pandeo. Doblar la longitud reduce $P_{cr}$ a la cuarta parte.</p>
</details>
</div>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>Deduce $P_{cr}$ a partir de la elástica e interpreta $B$ indeterminado como equilibrio neutro.</li>
    <li>¿Por qué se usa $I_{\min}$? ¿Por qué solo se revisan las barras comprimidas?</li>
    <li>¿Por qué no basta con $\text{FS}>1$ en diseño? Por imperfecciones, excentricidades y la interacción con la plastificación; se exige un margen.</li>
    <li>¿Qué propuesta harías para la barra más crítica de tu trabajo, y por qué esa?</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Buckling of columns».</p>

## Elemento viga 1D y 2D

<p>La viga añade el giro como grado de libertad y resiste cortante y flexión. Con funciones cúbicas de Hermite,
cuatro grados de libertad por elemento bastan para reproducir la elástica exacta de una viga con cargas puntuales.</p>





<h3>Ecuaciones de la viga</h3>
<p>Convenio del curso: eje $x$ a lo largo de la viga, flecha $w$ (o $u_y$) positiva hacia arriba, carga $q$ positiva hacia arriba.</p>
$$M = EI\frac{d^2w}{dx^2},\qquad \frac{dM}{dx} = -S,\qquad \frac{dS}{dx} = -q\quad\Longrightarrow\quad \frac{d^2}{dx^2}\!\left(EI\frac{d^2w}{dx^2}\right) = q .$$
<p>Condiciones de contorno típicas: flecha y giro impuestos ($w=\bar w$, $w' = \bar\theta$) en un empotramiento, y cortante y momento ($S=\bar P$, $M=\bar M$) en un extremo libre.</p>

<h3>Matriz de rigidez del elemento</h3>
<p>Grados de libertad por nodo: flecha $u_y$ y giro $\theta_z$. Elemento de longitud $l^e$ e inercia $I_z$:</p>
$$\mathbf K^e = \frac{E I_z}{(l^e)^3}\begin{bmatrix}
12 & 6l & -12 & 6l\\ 6l & 4l^2 & -6l & 2l^2\\ -12 & -6l & 12 & -6l\\ 6l & 2l^2 & -6l & 4l^2\end{bmatrix},\qquad \mathbf u^e = [u_{y1},\theta_1,u_{y2},\theta_2]^T .$$
<p>Cada columna es el vector de fuerzas y momentos nodales que produce un desplazamiento unitario en ese grado de libertad con los demás bloqueados.
Por eso, en cada columna, los términos de fuerza (filas 1 y 3) suman cero: equilibrio vertical.</p>

<h3>Cargas distribuidas: fuerzas nodales equivalentes</h3>
<p>Una carga repartida no se puede poner en los nodos «a ojo»: se sustituye por fuerzas y momentos nodales <em>consistentes</em>, con el mismo trabajo virtual.
Para una carga uniforme $\bar q^e$ en el elemento (guía ALG_1DBEAM):</p>
$$\mathbf F^e = \frac{\bar q^e l^e}{2}\begin{bmatrix}1\\ l^e/6\\ 1\\ -l^e/6\end{bmatrix} = \begin{bmatrix}\bar q l/2\\ \bar q l^2/12\\ \bar q l/2\\ -\bar q l^2/12\end{bmatrix}.$$
<p>Si la carga varía (como la sustentación $q_0\cos(\pi x/2L_1)$ o la masa decreciente del trabajo 3), se usa el valor medio $\bar q^e$ en cada elemento.
Al refinar la malla el error de esa aproximación desaparece. Las cargas puntuales (APU, cola) se colocan en un nodo.</p>

<h3>Postproceso: esfuerzos y elástica</h3>
<ol>
  <li>Fuerzas internas en los nodos del elemento: $\hat{\mathbf F}^e_{int} = \mathbf K^e\mathbf u^e$. Es lo que hace la guía. Si el elemento lleva carga repartida, restar sus fuerzas equivalentes, $\mathbf K^e\mathbf u^e-\mathbf F^e$, da los esfuerzos en los nodos (exactos cuando $\mathbf u^e$ y $\mathbf F^e$ lo son); sin restarlas, la diferencia desaparece al refinar.</li>
  <li>Cortante y momento con el convenio de la guía: $F_y(e,1) = -\hat F^e_{int,1}$, $F_y(e,2) = \hat F^e_{int,3}$, $M_z(e,1) = -\hat F^e_{int,2}$, $M_z(e,2) = \hat F^e_{int,4}$.</li>
  <li>Flecha dentro del elemento: el polinomio cúbico $u_y(x') = a x'^3 + b x'^2 + c x' + d$, con</li>
</ol>
$$\begin{bmatrix}a\\b\\c\\d\end{bmatrix} = \frac{1}{l^3}\begin{bmatrix}2 & l & -2 & l\\ -3l & -2l^2 & 3l & -l^2\\ 0 & l^3 & 0 & 0\\ l^3 & 0 & 0 & 0\end{bmatrix}\mathbf u^e,\qquad
\theta_z(x') = 3ax'^2 + 2bx' + c .$$
<div class="box key">
  <span class="box-title">Qué es exacto y qué no</span>
  <ul>
    <li>Con <strong>cargas puntuales</strong> en los nodos la cúbica es la solución exacta de la elástica: un elemento por tramo basta.</li>
    <li>Con <strong>carga distribuida</strong>, los desplazamientos y giros <em>nodales</em> son exactos en 1D si las fuerzas consistentes $\mathbf F^e = \int_0^{l}\mathbf N^T q(x)\,dx$ se integran exactamente. Para una carga uniforme eso es justo la fórmula de arriba. Para una carga variable, sustituirla por su media $\bar q^e$ (aunque la media se calcule exactamente) pierde su primer momento en el elemento y los valores nodales dejan de ser exactos: el error baja como $h^2$. Entre nodos la cúbica tampoco reproduce la cuártica exacta.</li>
    <li>El cortante que sale de $\mathbf K^e\mathbf u^e$ es constante por elemento y el momento, lineal: los diagramas en escalera convergen al refinar.</li>
  </ul>
</div>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t06-vigas-fem.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<h3>Elemento de pórtico 2D (axil + flexión)</h3>
<p>Superponiendo el elemento barra (axil) y el de viga (flexión), cada nodo tiene $u_x', u_y', \theta_z$ y $\mathbf K'^e$ es de 6×6.
Como el giro $\theta_z$ no cambia al rotar en el plano, la matriz de rotación es</p>
$$\mathbf R^e = \begin{bmatrix}\mathbf r&\mathbf 0\\ \mathbf 0&\mathbf r\end{bmatrix},\qquad \mathbf r = \begin{bmatrix}c&s&0\\-s&c&0\\0&0&1\end{bmatrix},\qquad \mathbf K^e = \mathbf R^{eT}\mathbf K'^e\mathbf R^e .$$

<div class="card">
<p><strong>Ejercicio.</strong> Voladizo de longitud $L$ con carga $P$ hacia arriba en la punta, modelado con <em>un</em> elemento. Halla la flecha y el giro de la punta y el momento en el empotramiento.</p>
<details class="sol"><summary>Solución</summary>
<p>Con $u_1=\theta_1=0$ queda el sistema 2×2</p>
$$\frac{EI}{L^3}\begin{bmatrix}12&-6L\\-6L&4L^2\end{bmatrix}\begin{bmatrix}u_2\\ \theta_2\end{bmatrix} = \begin{bmatrix}P\\0\end{bmatrix}\ \Rightarrow\ u_2 = \frac{PL^3}{3EI},\ \ \theta_2 = \frac{PL^2}{2EI}.$$
<p>Fila 2 de $\mathbf K^e\mathbf u^e$: $\hat F_{int,2} = \frac{EI}{L^3}(-6L u_2 + 2L^2\theta_2) = -PL$, de donde $M_z(0) = PL$. Coincide con la solución exacta:
un solo elemento es exacto para cargas puntuales.</p>
</details>
</div>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>¿Por qué cúbicas? Porque se necesitan 4 coeficientes para imponer 4 condiciones nodales ($u$ y $\theta$ en cada nodo), y porque la elástica sin carga es cúbica.</li>
    <li>¿Qué son las fuerzas nodales equivalentes y por qué aparece un momento $\pm ql^2/12$?</li>
    <li>¿Por qué los diagramas de cortante y momento salen «en escalera» y cómo mejoran al refinar?</li>
    <li>¿Cómo se estudia la convergencia y qué solución se toma como «exacta» si no hay solución analítica? Una malla muy fina.</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Beam element 1D and 2D» y guía ALG_1DBEAM.</p>

## Flexión simétrica y no simétrica

<p>Las estructuras aeronáuticas (ala, fuselaje, cola) son vigas de pared delgada que trabajan a flexión, cortante, torsión y axil.
Este tema da la tensión normal producida por los momentos flectores en cualquier sección, sea simétrica o no.</p>





<h3>Contexto: estructuras semimonocasco</h3>
<p>Las cargas aerodinámicas actúan en el centro de presiones y, junto al peso, producen en cada sección <strong>axil, cortantes $S_x, S_y$,
flectores $M_x, M_y$ y torsor $T$</strong>. Frente a las estructuras de celosía (tubos soldados) y las monocasco puras (solo revestimiento), casi todos los aviones
son <strong>semimonocasco</strong>: revestimiento con larguerillos, cuadernas y costillas. Los larguerillos y los largueros llevan la tensión de flexión y el revestimiento lleva el cortante.</p>

<h3>Flexión pura simétrica (Euler-Bernoulli)</h3>
<p>Hipótesis: la sección plana sigue plana y perpendicular al eje deformado, los desplazamientos son pequeños y el material es elástico lineal.
Las fibras de la <strong>superficie neutra</strong> no cambian de longitud. Con la flecha $w$ hacia arriba y curvatura $w''$ (positiva si la viga se curva hacia arriba, comprimiendo las fibras superiores):</p>
$$\varepsilon_z = -y\,w'',\qquad \sigma_z = -E\,y\,w'',\qquad M_x = \int_A\sigma_z\,y\,dA = -E I_{xx}\,w''\ \Rightarrow\ \boxed{\sigma_z = \frac{M_x\,y}{I_{xx}}}$$
<p>con $M_x$ el momento como vector (regla de la mano derecha). En la viga 1D del tema 6 se usa $M = EIw''$, es decir, $M = -M_x$.</p>
<p>El axil nulo, $\int\sigma\,dA = 0$, obliga a que el eje neutro pase por el <strong>centroide</strong>. Ejemplo de la importancia de la orientación: un rectángulo $b\times h$
con $h = 3{,}5\,b$ es $3{,}5^2 \approx 12$ veces más rígido de canto ($bh^3/12$) que de plano ($hb^3/12$).</p>

<h3>Flexión asimétrica</h3>
<p>Si los ejes $x, y$ no son principales ($I_{xy}\neq0$, como en la sección en Z con sus ejes horizontal y vertical), un momento $M_x$ produce también curvatura en el otro plano. Con ejes $x, y$
<strong>centroidales</strong> y momentos como vectores según la regla de la mano derecha ($z$ a lo largo de la viga), el convenio del curso es</p>
$$\boxed{\ \sigma_z = -\left(\frac{M_yI_{xx}+M_xI_{xy}}{I_{xx}I_{yy}-I_{xy}^2}\right)x + \left(\frac{M_xI_{yy}+M_yI_{xy}}{I_{xx}I_{yy}-I_{xy}^2}\right)y\ }$$
<p>con $I_{xx}=\int y^2dA$, $I_{yy}=\int x^2dA$, $I_{xy}=\int xy\,dA$. Si $I_{xy}=0$ se reduce a $\sigma_z = \dfrac{M_xy}{I_{xx}} - \dfrac{M_yx}{I_{yy}}$.
El signo menos aparece porque un $M_y$ positivo comprime las fibras con $x>0$.</p>
<div class="box warn">
  <span class="box-title">Ojo con los convenios</span>
  <p>El libro de Megson define $M_y$ con otro signo y su fórmula tiene los signos cambiados. Usa siempre el convenio del curso y compruébalo con un caso simétrico sencillo.</p>
</div>
<h4>Eje neutro</h4>
<p>Es el lugar de $\sigma_z=0$: una recta por el centroide con</p>
$$\frac{y_{NA}}{x_{NA}} = \frac{M_yI_{xx}+I_{xy}M_x}{M_xI_{yy}+I_{xy}M_y}.$$
<p>En general <strong>no</strong> es perpendicular al plano del momento. La tensión máxima está en el punto más alejado del eje neutro, no del eje $x$.</p>
<h4>Ejes principales</h4>
<p>Girando los ejes un ángulo $\alpha$ con $\tan2\alpha = -\dfrac{2I_{xy}}{I_{xx}-I_{yy}}$ se anula el producto de inercia, y en esos ejes vale la fórmula simétrica en cada dirección. Los momentos principales son</p>
$$I_{1,2} = \frac{I_{xx}+I_{yy}}{2}\pm\sqrt{\left(\frac{I_{xx}-I_{yy}}{2}\right)^2+I_{xy}^2}.$$

<h4>Procedimiento</h4>
<ol>
  <li>Centroide: $\bar x = \sum A_i x_i/\sum A_i$, $\bar y = \sum A_iy_i/\sum A_i$.</li>
  <li>Inercias respecto al centroide (Steiner): $I_{xx}=\sum(I_{xx,i}+A_i\bar y_i^2)$, ídem $I_{yy}$, e $I_{xy}=\sum(I_{xy,i}+A_i\bar x_i\bar y_i)$.</li>
  <li>Momentos en la sección ($M_x$, $M_y$) a partir de las cargas.</li>
  <li>$\sigma_z$ en cada punto con la fórmula general; eje neutro; punto crítico.</li>
</ol>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t07-flexion.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<div class="card">
<p><strong>Ejemplo (sección en Z).</strong> Alma vertical $h=200$ mm, alas $b=100$ mm (superior hacia $+x$, inferior hacia $-x$) y espesor $t=8$ mm,
con aproximación de pared delgada. Actúa $M_x = 10$ kN·m. Halla las tensiones máximas.</p>
<details class="sol"><summary>Solución</summary>
<p>Por antisimetría, el centroide está en el centro del alma. Despreciando términos en $t^3$:</p>
$$I_{xx} = \frac{th^3}{12} + 2bt\left(\frac h2\right)^2 = 21{,}33\times10^6,\quad I_{yy} = \frac{2tb^3}{3} = 5{,}33\times10^6,\quad I_{xy} = \frac{htb^2}{2} = 8{,}00\times10^6\ \text{mm}^4.$$
<p>Con $M_y=0$: $\sigma_z = \dfrac{M_x}{I_{xx}I_{yy}-I_{xy}^2}\left(-I_{xy}\,x + I_{yy}\,y\right) = -1{,}607\,x + 1{,}071\,y$ (MPa, mm).</p>
<p>Unión alma-ala superior $(0, 100)$: $\sigma = +107{,}1$ MPa. Punta del ala superior $(100,100)$: $-53{,}6$ MPa. Por antisimetría, abajo los signos se invierten.
El eje neutro es $y = 1{,}5\,x$ (56,3° respecto a $x$). La fórmula simétrica habría dado $M_xy/I_{xx} = 46{,}9$ MPa: <strong>menos de la mitad</strong> de la tensión real.</p>
</details>
</div>

<h3>Cargas transversales: relación con el cortante</h3>
<p>Con cargas transversales, $M$ varía a lo largo de la viga y aparece el cortante: $\dfrac{dS}{dz} = -q$, $\dfrac{dM}{dz} = -S$, con el momento de la viga 1D $M = EIw'' = -M_x$; de forma equivalente, $\dfrac{dM_x}{dz} = S_y$ (ver el recuadro de convenios del tema 9).
La variación de $\sigma_z$ a lo largo del eje es la que origina el <a href="#t09">flujo de cortante</a> del tema 9.</p>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>¿Por qué el eje neutro pasa por el centroide? Porque en flexión pura el axil es nulo.</li>
    <li>¿Qué indica $I_{xy}\neq0$ y cuándo es nulo? Es nulo cuando $x, y$ son ejes principales; basta con que uno sea eje de simetría, pero una sección sin simetría también tiene ejes principales.</li>
    <li>¿Por qué el eje neutro no es perpendicular al plano de carga en flexión asimétrica, y cómo encuentras el punto crítico?</li>
    <li>Escribe la fórmula general y deduce el caso simétrico.</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Bending, shear and torsion of thin-walled beams» (flexión simétrica y asimétrica, ejemplo de la viga cajón de cuatro largueros).</p>

## Secciones de pared delgada

<p>En las estructuras aeronáuticas el espesor es mucho menor que las dimensiones de la sección. Eso permite trabajar con la
línea media y despreciar los términos en $t^2$ y $t^3$, y vuelve las propiedades de sección casi triviales de calcular.</p>





<h3>Hipótesis de pared delgada</h3>
<ol>
  <li>El espesor $t$ es pequeño frente a las dimensiones de la sección ($t \ll D$).</li>
  <li>Las tensiones son <strong>constantes a través del espesor</strong> (salvo en torsión).</li>
  <li>Se desprecian $t^2, t^3, \dots$ al calcular las propiedades de sección.</li>
  <li>La sección se representa por la <strong>línea media</strong> de sus paredes, con $dA = t\,ds$.</li>
</ol>
<p>Una consecuencia: la inercia propia de una pared respecto a su eje longitudinal, $Lt^3/12$, es despreciable. Por ejemplo, en un cajón de lado $a$, las paredes paralelas al eje de flexión contribuyen
solo con su término de Steiner.</p>

<h3>Pared recta inclinada</h3>
<p>Pared de longitud $a$ y espesor $t$, centrada en el origen e inclinada $\theta$ respecto a $x$. Con $x = s\cos\theta$, $y = s\sin\theta$, $dA = t\,ds$:</p>
$$I_{xx} = \int_{-a/2}^{a/2}(s\sin\theta)^2t\,ds = \frac{ta^3}{12}\sin^2\theta,\quad I_{yy} = \frac{ta^3}{12}\cos^2\theta,\quad I_{xy} = \frac{ta^3}{24}\sin2\theta .$$
<p>Casos límite: $\theta = 90°$ (alma vertical) da $I_{xx} = ta^3/12$, y $\theta = 0$ da $I_{xx}\approx 0$ (solo el término $at^3/12$, despreciado).</p>

<h3>Pared curva: arco y círculo</h3>
<p>Arco de radio $r$ con $s = r\theta$, $ds = r\,d\theta$, $x = r\cos\theta$, $y = r\sin\theta$:</p>
$$I_{xx} = \int y^2\,t\,r\,d\theta = t r^3\int\sin^2\theta\,d\theta,\qquad I_{yy} = t r^3\int\cos^2\theta\,d\theta .$$
<ul>
  <li><strong>Círculo completo</strong> ($r$ es el radio <em>medio</em>; si te dan el exterior $R$, usa $r = R - t/2$): $I_{xx} = I_{yy} = \pi r^3 t$, con área $A = 2\pi rt$.</li>
  <li><strong>Semicírculo</strong> ($x\le0$, de $\theta=\pi/2$ a $3\pi/2$): $I_{xx} = \tfrac12\pi r^3t$, área $\pi rt$, centroide en $\bar x = -2r/\pi$. Respecto a su centroide, $I_{yy} = \tfrac{\pi}{2}r^3t - A\bar x^2 \approx 0{,}30\,r^3t$.</li>
</ul>
<div class="box key">
  <span class="box-title">Secciones compuestas (cuerda + arco, cajones, perfiles)</span>
  <p>Calcula las propiedades de cada pared respecto a <em>sus</em> ejes, ponlas todas respecto a un sistema común con Steiner, halla el centroide
  $\bar y = \sum A_i y_i/\sum A_i$ y traslada al centroide: $I_{xx} = \sum I_i + \sum A_i y_i^2 - A\bar y^2$. Si una pared corta a otra (un suelo que corta el círculo),
  calcula primero los puntos de intersección para conocer la longitud de la cuerda.</p>
</div>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t08-idealizacion.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<h3>Ejemplo del curso: sección en Z</h3>
<p>Alma $h$, alas $h/2$, espesor $t$ uniforme, centroide en el centro del alma (antisimetría). Despreciando los términos marcados como pequeños:</p>
$$I_{xx} = \frac{th^3}{12} + 2\cdot\frac h2 t\left(\frac h2\right)^2 = \frac{th^3}{3},\qquad I_{yy} = 2\left[\frac{t}{12}\left(\frac h2\right)^3 + \left(\frac h4\right)^2\frac{th}{2}\right] = \frac{th^3}{12},\qquad I_{xy} = \frac{th^3}{8}.$$
<p>Con un momento $M_x$ positivo, $\sigma_z = \dfrac{I_{yy}y - I_{xy}x}{I_{xx}I_{yy}-I_{xy}^2}M_x = \dfrac{M_x}{th^3}(6{,}86\,y - 10{,}3\,x)$. El eje neutro es $y = \tfrac32x$
y la tensión máxima, $3{,}43\,M_x/(th^2)$, aparece en las uniones alma-ala, no en las puntas de las alas. Explóralo en el widget del
<a href="#t07">tema 7</a> (forma «Z» con $b = h/2$).</p>

<h3>Complemento: idealización en largueros (booms)</h3>
<p>En una sección semimonocasco real, la tensión normal la llevan sobre todo los larguerillos. El modelo idealizado concentra el área en
<strong>booms</strong> que solo resisten tensión normal, mientras que el revestimiento solo resiste cortante. Si el revestimiento también trabaja a flexión, su
contribución se reparte entre los booms adyacentes. Para un panel de anchura $b$ y espesor $t_D$ entre los booms 1 y 2:</p>
$$B_1 = \frac{t_Db}{6}\left(2 + \frac{\sigma_2}{\sigma_1}\right).$$
<p>En el ejemplo de la viga cajón con cuatro largueros de las diapositivas, en cambio, el revestimiento se toma «inefectivo en flexión», así que se usan solo las áreas de las alas, sin el término del panel.
Con booms, las integrales de sección se convierten en sumas: $I_{xx} = \sum B_iy_i^2$ e $\int t\,y\,ds \to \sum B_iy_i$ en el flujo de cortante.</p>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>Enuncia las hipótesis de pared delgada y explica qué términos se desprecian y por qué.</li>
    <li>Deduce la inercia de una pared inclinada y la de un círculo de pared delgada.</li>
    <li>¿Cómo calcularías el centroide y la inercia de un fuselaje circular con un suelo? Por paredes, con Steiner y la longitud de la cuerda.</li>
    <li>¿Dónde está la tensión máxima en la Z y por qué no en las puntas?</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Bending – idealizations» (pared inclinada, sección curva, sección en Z).</p>

## Cortante en pared delgada

<p>El cortante no se reparte uniformemente: fluye por las paredes como un caudal. El <strong>flujo de cortante</strong> $q = \tau t$
se obtiene del equilibrio longitudinal de un elemento de pared. En una sección cerrada hace falta además una ecuación de momentos.</p>





<h3>Hipótesis</h3>
<ol>
  <li>Pared delgada, sección uniforme a lo largo de la viga (el espesor puede variar con $s$).</li>
  <li>Efectos de restricción axial despreciables. Las tensiones normales a la superficie de la pared son nulas.</li>
  <li>Las tensiones tangenciales son constantes a través del espesor: se trabaja con $q(s) = \tau(s)\,t(s)$.</li>
</ol>
<p>La coordenada $s$ recorre la línea media desde un origen conveniente.</p>

<h3>Equilibrio de un elemento de pared</h3>
<p>En dirección $z$, para un elemento $\delta s\times\delta z$ (sin cargas de volumen):</p>
$$\frac{\partial q}{\partial s} + t\,\frac{\partial\sigma_z}{\partial z} = 0 .$$
<p>Con la fórmula de flexión del tema 7 y $S_y = \dfrac{\partial M_x}{\partial z}$, $S_x = -\dfrac{\partial M_y}{\partial z}$ (convenio del curso):</p>
$$\frac{\partial\sigma_z}{\partial z} = \frac{S_xI_{xx}-S_yI_{xy}}{I_{xx}I_{yy}-I_{xy}^2}\,x + \frac{S_yI_{yy}-S_xI_{xy}}{I_{xx}I_{yy}-I_{xy}^2}\,y .$$

<div class="box warn">
  <span class="box-title">Convenios de signos entre temas</span>
  <p>Aquí $S_x, S_y$ son las componentes de la fuerza cortante sobre la cara de normal $+z$ y $M_x, M_y$ los momentos como vectores (regla de la mano derecha),
  con $S_y = \partial M_x/\partial z$ y $S_x = -\partial M_y/\partial z$. En la viga 1D (temas 6 y 7) se usa $M = EIw''$ con $dM/dz = -S$. Las dos descripciones
  son coherentes: para flexión en el plano vertical, $M_x = -M$ (un momento que curva la viga hacia arriba, $w''>0$, comprime las fibras superiores) y $S_y = S$.
  Cambian los nombres y el signo del momento, no el esfuerzo cortante.</p>
</div>

<h3>Secciones abiertas</h3>
<p>Integrando desde un borde libre (donde $q=0$):</p>
$$\boxed{\begin{aligned} q(s) = &-\frac{S_xI_{xx}-S_yI_{xy}}{I_{xx}I_{yy}-I_{xy}^2}\int_0^s t\,x\,ds\\ &-\frac{S_yI_{yy}-S_xI_{xy}}{I_{xx}I_{yy}-I_{xy}^2}\int_0^s t\,y\,ds\end{aligned}}$$
<p>Con ejes principales ($I_{xy}=0$; por ejemplo, si $x$ o $y$ es eje de simetría):</p>
$$q(s) = -\frac{S_x}{I_{yy}}\int_0^s t\,x\,ds - \frac{S_y}{I_{xx}}\int_0^s t\,y\,ds .$$
<p>Las integrales son los <strong>momentos estáticos</strong> de la parte de sección recorrida. Por eso, en paredes rectas de espesor constante con solo $S_y$ e $I_{xy}=0$, $q$ es lineal en las paredes horizontales (paralelas al eje $x$) y parabólica en las verticales;
y en una pared $dq/ds = -t\,\partial\sigma_z/\partial z$: si no se le unen otras ramas, $|q|$ tiene un extremo local donde $\partial\sigma_z/\partial z = 0$. Con solo $S_y$ e $I_{xy}=0$, $dq/ds \propto t\,y$ y ese punto es donde la pared cruza el eje centroidal $y=0$ (el eje neutro de la flexión por $M_x$). Ojo: un $M_y$ constante puede inclinar el eje neutro de $\sigma_z$ sin cambiar $q$, así que la regla es $\partial\sigma_z/\partial z=0$, no «el eje neutro de $\sigma_z$». Un $q$ negativo significa que fluye en sentido contrario a $s$.</p>
<div class="box key">
  <span class="box-title">Uniones de paredes (secciones ramificadas)</span>
  <p>En un nudo donde se juntan varias paredes, el equilibrio longitudinal de un pequeño elemento del nudo da la misma regla que la corriente en un nudo de un circuito:
  <strong>el flujo que entra es igual a la suma de los que salen</strong>, $\sum q_{\text{entra}} = \sum q_{\text{sale}}$. Cada rama se integra desde un punto donde $q$ es conocido
  (un borde libre, o un punto del eje de simetría con carga simétrica) hasta el nudo, y la rama que sigue <em>arranca</em> con la suma de lo que llega.</p>
  <p><strong>Ejemplo: sección en T</strong> con $S_y$ (ala de anchura $b$ y espesor $t_f$ a una distancia $y_f$ por encima del eje neutro, alma de espesor $t_w$ hacia abajo).
  Cada media ala, integrada desde su extremo libre, llega al nudo con $q_1 = -\dfrac{S_y}{I_{xx}}\,t_f\,\dfrac b2\,y_f$. El alma arranca con $q = 2q_1$ y sigue
  $q_w(s) = 2q_1 - \dfrac{S_y}{I_{xx}}\int_0^s t_w\,y\,ds$. Comprobación: en el extremo libre del alma $q_w$ vuelve a 0, porque el momento estático de toda la sección respecto al eje neutro es nulo.</p>
</div>
<p>Esta fórmula supone que la carga pasa por el <strong>centro de cortante</strong>: así la sección no gira. Si no pasa, al cortante se le suma un torsor.</p>

<h3>Centro de cortante</h3>
<p>Es el punto de la sección por el que deben pasar las cargas cortantes para que no haya torsión. Se halla igualando el momento de la resultante con el momento de los flujos
respecto a un punto conveniente (donde se cortan muchas paredes, para que sus flujos no den momento):</p>
$$S_y\,\xi_S = \oint r_\perp(s)\,q(s)\,ds .$$
<ul>
  <li>Si la sección tiene un eje de simetría, el centro de cortante está sobre él.</li>
  <li>En secciones en ángulo o en cruz, donde todas las paredes se cortan en un punto, el centro de cortante es ese punto.</li>
  <li>En el canal (U) de espesor uniforme, alma $h$ y alas $b$, queda fuera de la sección, a $\xi_S = \dfrac{3b^2}{h+6b}$ del alma, en el lado contrario a las alas.</li>
</ul>


<p><a href="https://sergiogd112.github.io/MUEA_ER-study/t09-cortante.html" target="_blank" rel="noopener">Gráfico interactivo de este apartado</a> (en el sitio de la asignatura)</p>


<h3>Secciones cerradas</h3>
<p>En una sección cerrada no hay borde libre, así que el valor de $q$ en el origen es una incógnita $q_{s,0}$. Se «corta» la sección en $s=0$,
se calcula el flujo abierto y se añade una constante:</p>
$$q(s) = q_{\text{open}}(s) + q_{s,0}.$$
<p>$q_{s,0}$ sale del equilibrio de momentos respecto a un punto $A$: el momento de la carga aplicada iguala al de los flujos. Como $\oint \mathbf r\times\mathbf t\,ds = 2A_{in}\,\mathbf e_3$,
con $A_{in}$ el área encerrada por la línea media,</p>
$$2A_{in}\,q_{s,0}\,\mathbf e_3 = \mathbf r_A\times\mathbf S - \oint\mathbf r(s)\times\mathbf q_{\text{open}}(s)\,ds .$$
<p>Aquí $\mathbf r_A$ es el vector desde $A$ hasta cualquier punto de la línea de acción de $\mathbf S$, y $\mathbf r(s)$ se mide también desde $A$. Si $A$ está sobre la línea de acción de $\mathbf S$, el primer término desaparece. Si la sección es simétrica y la carga actúa en el plano de simetría, se puede elegir el origen sobre ese eje,
donde $q=0$, y entonces $q_{s,0}=0$.</p>
<div class="box key">
  <span class="box-title">Tubo circular de pared delgada</span>
  <p>Con $S_y$ por el centro y $I_{xx} = \pi r^3t$: $q(\theta) = \dfrac{S_y}{\pi r}\cos\theta$ (con $\theta$ medido desde el eje neutro), así que
  $\tau_{\max} = \dfrac{S_y}{\pi rt} = \dfrac{2S_y}{A}$ en el eje neutro: el doble del cortante medio.</p>
</div>

<h4>Secciones multicelulares</h4>
<p>Con $n$ células hay $n$ incógnitas $q_{s,0}$ (una por célula, cortándolas todas). Las ecuaciones son el equilibrio de momentos de toda la sección y $n-1$
condiciones de <strong>compatibilidad</strong>: todas las células giran lo mismo por unidad de longitud,</p>
$$\theta'_i = \frac{1}{2A_iG}\oint_{i}\frac{q}{t}\,ds,\qquad \theta'_1 = \theta'_2 = \dots ,$$
<p>donde $A_i$ es el área encerrada por la célula $i$ y, en una pared compartida, el flujo es la diferencia de los flujos de las dos células (con el signo de cada
recorrido). Si la carga actúa en un plano de simetría de la sección y ninguna pared está sobre el eje (una pared central a lo largo del eje sí lleva flujo), el flujo se anula en los puntos donde las paredes cortan el eje de simetría. Cortando por
esos puntos, cada mitad es una sección abierta ramificada y no hace falta la compatibilidad.</p>

<h4>Torsión de secciones cerradas (Bredt-Batho)</h4>
<p>Un momento torsor $T$ en una sección cerrada de una célula produce un flujo <strong>constante</strong> a lo largo de toda la pared, y el giro por unidad de longitud sale de la misma integral que la compatibilidad:</p>
$$q = \frac{T}{2A},\qquad \tau = \frac{q}{t},\qquad \theta' = \frac{T}{4A^2G}\oint\frac{ds}{t},$$
<p>con $A$ el área encerrada por la línea media. La tensión es máxima donde la pared es más delgada. Una carga cortante que no pasa por el centro de cortante se trata
como un cortante por el centro de cortante más este torsor, y los flujos se suman. Las secciones abiertas, en cambio, son muy poco rígidas a torsión.</p>

<h3>Combinación con flexión: punto crítico</h3>
<p>En cada punto de la pared hay a la vez $\sigma_z$ (flexión, máxima lejos del eje neutro) y $\tau$ (cortante, máxima cerca del eje neutro). El criterio de von Mises para
este estado plano es</p>
$$\sigma_{VM} = \sqrt{\sigma_z^2 + 3\tau^2}.$$
<p>Hay que recorrer la sección más solicitada (y, si hace falta, varias secciones) buscando el máximo. Este es el procedimiento del apartado E del trabajo 3.</p>

<div class="card">
<p><strong>Ejercicio.</strong> Canal de espesor $t$ uniforme, alma $h = 200$ mm y alas $b = 100$ mm, con $S_y = 10$ kN. Halla el flujo en la unión ala-alma, el máximo y el centro de cortante.</p>
<details class="sol"><summary>Solución</summary>
<p>$I_{xx} = \dfrac{th^3}{12} + 2bt\left(\dfrac h2\right)^2 = \dfrac{th^2(h+6b)}{12}$. En el ala, desde la punta: $|q| = \dfrac{S_y}{I_{xx}}\,t\,\dfrac h2\,s$.
En la unión ($s=b$): $|q_1| = \dfrac{S_y\,t\,hb/2}{I_{xx}} = \dfrac{6S_yb}{h(h+6b)} = 37{,}5$ N/mm.</p>
<p>En el alma la parábola alcanza su máximo en el eje neutro: $|q_{\max}| = \dfrac{S_yt}{I_{xx}}\left(\dfrac{hb}{2} + \dfrac{h^2}{8}\right) = 56{,}25$ N/mm.</p>
<p>Centro de cortante: tomando momentos respecto al punto medio del alma, solo las alas dan momento, $2\cdot\tfrac12 q_1 b\cdot\tfrac h2$, de donde
$\xi_S = \dfrac{q_1bh}{2S_y} = \dfrac{3b^2}{h+6b} = 37{,}5$ mm desde el alma, hacia fuera. Compruébalo en el widget. Los resultados no dependen de $t$, porque $t$ se cancela.</p>
</details>
</div>

<div class="box oral">
  <span class="box-title">Para el oral</span>
  <ul>
    <li>Deduce $\partial q/\partial s = -t\,\partial\sigma_z/\partial z$ y de ahí la fórmula de $q(s)$.</li>
    <li>¿Por qué $q=0$ en un borde libre? ¿Qué cambia en una sección cerrada y cómo se calcula $q_{s,0}$?</li>
    <li>Define el centro de cortante y explica dónde está en un canal y por qué.</li>
    <li>¿Dónde es máxima la tensión de cortante en un tubo y por qué no coincide con el máximo de $\sigma_z$? ¿Cómo combinas ambas?</li>
  </ul>
</div>
<p class="svg-muted" style="font-size:13px">Referencia: diapositivas «Shear of open and closed thin-walled beams» (ejemplos de flujo en sección abierta, centro de cortante y sección cerrada).</p>

## Método para los tres trabajos

<p>Qué se pide y cómo plantearlo, con los temas que usa cada uno. En el oral te preguntarán el porqué de cada decisión, así que mira también las preguntas de la
categoría «Trabajos» del <a href="er-quiz.html">banco</a>.</p>

<div class="box key">
  <span class="box-title">Formato común (plan de trabajo)</span>
  <ul>
    <li>Código propio (MATLAB recomendado) siguiendo las guías ALG_2DBAR / ALG_1DBEAM y las plantillas de Atenea.</li>
    <li>Informe: nombres del grupo (máximo 2), resumen sintético de los pasos, respuesta a <em>todas</em> las preguntas y conclusiones.</li>
    <li>Un ZIP con el informe y todos los ficheros <code>.m</code>; solo entrega un miembro.</li>
    <li>Fechas: A1 26 nov, A2 17 dic, A3 8 ene (o todo junto hasta el 15 ene). El oral de cada trabajo es el 20 ene.</li>
  </ul>
</div>

<h3>Trabajo 1 · Barras 2D: mecanismo flexible</h3>
<p>Celosía plana de dos materiales con un muelle entre dos nodos, un nodo fijo y desplazamientos verticales impuestos en otros dos. Después, un cambio uniforme de temperatura.
<strong>Temas: <a href="#t02">2</a>, <a href="#t03">3</a>, <a href="#t04">4</a>, <a href="#t05">5</a>.</strong></p>
<ol>
  <li>Completa las funciones de la plantilla: <code>connectDOFs</code> ($\mathbf T_d$), <code>computeKelBar</code>, <code>assemblyKG</code>, <code>computeF</code>, <code>applyCond</code>, <code>solveSys</code> y <code>computeStrainStressBar</code>.</li>
  <li>Lee la conectividad de la figura con cuidado y dibuja tu propia numeración de barras para el informe.</li>
  <li>El muelle es un elemento barra cuya rigidez axial $EA/L$ vale $k$.</li>
  <li>Desplazamientos impuestos: van en $\mathbf u_R$ con su signo, y $\mathbf K_{LR}\mathbf u_R$ actúa como carga.</li>
  <li>Temperatura: $\sigma_0 = -E\alpha\Delta T$ y fuerzas nodales equivalentes. No olvides sumar $\sigma_0$ a la tensión. Por linealidad, el caso combinado ($\Delta T$ y desplazamientos impuestos) es la suma del caso solo mecánico y el caso solo térmico: una buena comprobación independiente.</li>
  <li>Sin desplazamientos impuestos: con el nodo 3 fijo solo queda libre el giro rígido alrededor de 3; añade un apoyo que lo impida y justifica la elección.</li>
  <li>Pandeo: $\sigma_{cr} = \pi^2EI/(L^2A)$ en cada barra comprimida.</li>
  <li>Antes de escribir, pregúntate qué te dicen el <strong>equilibrio de momentos</strong> y el <strong>grado de hiperestatismo</strong>. Un buen informe explica los resultados además de listarlos.</li>
</ol>

<h3>Trabajo 2 · Barras 3D: ala delta</h3>
<p>Estructura espacial de tubos y cables que desciende a velocidad constante. Cargas: masa suspendida, peso propio de las barras, sustentación y resistencia repartidas,
y la fuerza del piloto que evita el giro. Después, una ráfaga.
<strong>Temas: <a href="#t03">3</a> (3D, fuerzas de volumen e inercia), <a href="#t05">5</a>.</strong></p>
<ol>
  <li>Generaliza las funciones a 3D: $\mathbf K^e$ de 6×6 con los cosenos directores.</li>
  <li>Peso propio: $\rho gAl/2$ en cada nodo de cada barra (tubo: $A = \frac\pi4(D^2-d^2)$, $I = \frac{\pi}{64}(D^4-d^4)$; varilla maciza: $A=\frac\pi4D^2$).</li>
  <li><strong>Equilibrio global primero</strong>: con la estructura como sólido rígido, plantea $\sum F = 0$ y $\sum M = 0$ para obtener $L$, $D$ y $T$ (vuelo a velocidad constante).</li>
  <li>Las cargas quedan autoequilibradas, así que basta con prescribir 6 grados de libertad que eliminen los modos rígidos. Las reacciones deben salir (casi) nulas: es la comprobación.</li>
  <li>Ráfaga: las cargas aerodinámicas crecen un 15 %. El momento extra lo compensa el piloto con $T'$ y la fuerza neta en $x$ y $z$ produce una aceleración. Aplica d'Alembert: fuerzas de inercia $-m\,\mathbf a$ repartidas según la masa de cada nodo.</li>
  <li>Los cables (varillas finas) solo deberían trabajar a tracción. Si alguno sale comprimido, coméntalo.</li>
  <li>La plantilla menciona la función <code>plotBarStress3D</code>; si no la tienes, adapta <code>plotBarStressDef</code> a 3D (<code>plot3</code>/<code>patch</code> con <code>z</code>).</li>
</ol>

<h3>Trabajo 3 · Vigas 1D: fuselaje posterior</h3>
<p>Fuselaje trasero modelado como voladizo con masa repartida variable, sustentación del fuselaje, APU en la punta y carga de cola, más una sección circular de pared delgada con suelo.
<strong>Temas: <a href="#t06">6</a>, <a href="#t07">7</a>, <a href="#t08">8</a>, <a href="#t09">9</a>.</strong></p>
<ol>
  <li>A) Propiedades de la sección: centroide e inercia de un círculo de pared delgada más una cuerda (el suelo). La longitud de la cuerda sale de la intersección con el círculo. Usa Steiner. Notación: el $I_{zz}$ del enunciado y de ALG_1DBEAM (flexión con flecha $u_y$) es el $I_{xx}$ del tema 7, respecto al eje horizontal centroidal; y si el radio dado es el exterior, en pared delgada se trabaja con el radio medio $R - t_s/2$ (o se justifica la diferencia).</li>
  <li>B) Carga de cola: $M_z(0) = 0$ es una ecuación de momentos en el empotramiento con todas las cargas: integrales de $\lambda(x)g$ y $q(x)$ por su brazo, más las cargas puntuales.</li>
  <li>C) Elementos viga: carga por elemento con su valor medio $\bar q^e$ (fuerzas consistentes), cargas puntuales en el nodo de la punta y postproceso con la guía ALG_1DBEAM.</li>
  <li>D) Convergencia: error relativo de la flecha en la punta frente a una malla muy fina, en escala logarítmica. Comenta la pendiente.</li>
  <li>E) Sección crítica: combina $\sigma$ de flexión y $\tau$ del flujo de cortante. La sección con suelo es <strong>cerrada y de dos células</strong>: piensa cómo repartir el cortante y cómo afecta a $\tau$. Aplica von Mises punto a punto.</li>
</ol>

<div class="box oral">
  <span class="box-title">Para el oral de cada trabajo</span>
  <ul>
    <li>Debes saber abrir tu código y señalar dónde se ensambla, dónde entran las condiciones de contorno y dónde se calcula la tensión.</li>
    <li>Ten preparadas dos o tres comprobaciones independientes: equilibrio global, un caso analítico sencillo, una malla más fina.</li>
    <li>Prepara una frase que explique cada resultado «sorprendente».</li>
  </ul>
</div>
