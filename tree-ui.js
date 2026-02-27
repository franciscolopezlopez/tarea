// script/tree-ui.js
export class TreeUI {

    constructor() {
        this.expressionInput = document.getElementById('expression');
        this.nodeValueInput = document.getElementById('node-value');
        this.currentNodeDisplay = document.getElementById('current-node');
        this.inorderResultDisplay = document.getElementById('inorder-result');
        this.expressionResultDisplay = document.getElementById('expression-result');
        this.treeContainer = document.getElementById('tree-container');
    }

    /**
     * Mostrar nodo actual
     */
    updateCurrentNodeDisplay(value) {
        this.currentNodeDisplay.textContent =
            `Nodo Actual: ${value || 'Ninguno'}`;
    }

    /**
     * 🔥 MUESTRA EXPRESIÓN + PASOS + RESULTADO
     * (Sirve para árbol automático y manual)
     */
    updateInorder(expression, pasosHTML) {

        // Mostrar expresión generada
        this.inorderResultDisplay.innerHTML =
            `<b>Expresión:</b> ${expression}`;

        // Mostrar pasos y resultado final
        this.expressionResultDisplay.innerHTML =
            pasosHTML;
    }

    /**
     * Limpiar todo
     */
    clearAll() {

        this.expressionInput.value = '';
        this.nodeValueInput.value = '';

        this.currentNodeDisplay.textContent =
            'Nodo Actual: Ninguno';

        this.inorderResultDisplay.innerHTML =
            'Expresión: ';

        this.expressionResultDisplay.innerHTML =
            'Resultado: ';

        this.treeContainer.innerHTML = '';
    }

    /**
     * 🔥 DIBUJA EL ÁRBOL NODO POR NODO (RECURSIVO)
     */
    drawTree(root) {

        this.treeContainer.innerHTML = '';

        if (!root) return;

        const svgNS = "http://www.w3.org/2000/svg";

        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "500");
        svg.setAttribute("viewBox", "-500 -50 1000 600");
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

        this.treeContainer.appendChild(svg);

        const drawNode = (node, x, y, level) => {

            if (!node) return;

            const horizontalSpacing =
                Math.max(400 / (level + 0), 100);

            const verticalSpacing = 100;

            const circleColor = "#28a745";

            // ---------- IZQUIERDA ----------
            if (node.left) {

                const leftX = x - horizontalSpacing;
                const leftY = y + verticalSpacing;

                const line = document.createElementNS(svgNS, "line");
                line.setAttribute("x1", x);
                line.setAttribute("y1", y + 20);
                line.setAttribute("x2", leftX);
                line.setAttribute("y2", leftY - 20);
                line.setAttribute("stroke", "#000");
                line.setAttribute("stroke-width", "2");

                svg.appendChild(line);

                drawNode(node.left, leftX, leftY, level + 1);
            }

            // ---------- DERECHA ----------
            if (node.right) {

                const rightX = x + horizontalSpacing;
                const rightY = y + verticalSpacing;

                const line = document.createElementNS(svgNS, "line");
                line.setAttribute("x1", x);
                line.setAttribute("y1", y + 20);
                line.setAttribute("x2", rightX);
                line.setAttribute("y2", rightY - 20);
                line.setAttribute("stroke", "#000");
                line.setAttribute("stroke-width", "2");

                svg.appendChild(line);

                drawNode(node.right, rightX, rightY, level + 1);
            }

            // ---------- NODO ----------
            const circle = document.createElementNS(svgNS, "circle");
            circle.setAttribute("cx", x);
            circle.setAttribute("cy", y);
            circle.setAttribute("r", 20);
            circle.setAttribute("fill", circleColor);
            circle.setAttribute("stroke", "#000");
            circle.setAttribute("stroke-width", "2");

            svg.appendChild(circle);

            // ---------- TEXTO ----------
            const text = document.createElementNS(svgNS, "text");
            text.setAttribute("x", x);
            text.setAttribute("y", y + 5);
            text.setAttribute("text-anchor", "middle");
            text.setAttribute("fill", "white");
            text.setAttribute("font-size", "16px");
            text.setAttribute("font-weight", "bold");

            text.textContent = node.value;

            svg.appendChild(text);
        };

        // raíz
        drawNode(root, 0, 50, 1);
    }
}