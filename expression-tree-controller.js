// script/expression-tree-controller.js
import { Node } from './node.js';
import { ExpressionTree } from './tree.js';
import { isValidExpression, evaluarPasoAPaso } from './utils.js';
import { TreeUI } from './tree-ui.js';

export class ExpressionTreeController {

    constructor() {
        this.treeUI = new TreeUI();
    }

    clearAll() {
        this.treeUI.clearAll();
    }

    /**
     * Construye el árbol desde una expresión ingresada.
     */
    buildTreeFromExpression() {

        const expression = this.treeUI.expressionInput.value.trim();

        // limpiar interfaz
        this.treeUI.clearAll();
        this.expTree = new ExpressionTree();

        // validar expresión
        if (!isValidExpression(expression)) {
            alert("Expresión no válida. Solo se permiten números y operadores.");
            return;
        }

        // mostrar expresión
        this.treeUI.updateInorder(expression, '');

        // permite raíces n√
        const soloNumerosYOperadores = /^[0-9+\-*/\s()\^\.√]+$/;

        if (soloNumerosYOperadores.test(expression)) {

            try {

                // 🔥 cálculo paso a paso
                const data = evaluarPasoAPaso(expression);

                // ⚠️ pasos ya vienen formateados
                const salida =
                    data.pasos
                        .map((p, i) => `Paso ${i + 1}: ${p}`)
                        .join("<br>") +
                    "<br><br><b>Resultado final: " +
                    data.resultado +
                    "</b>";


                this.treeUI.updateInorder(expression, salida);

            } catch (error) {
                console.error(error);
                this.treeUI.updateInorder(expression, "Expresión inválida");
            }

        } else {
            this.treeUI.updateInorder(expression, "No se puede calcular");
        }

        // ✅ construir árbol DESPUÉS del cálculo
        this.expTree.buildTreeFromExpression(expression);
        this.treeUI.drawTree(this.expTree.root);
    }


    /**
     * Construcción manual del árbol
     */
    startBuildingTree() {

        const value = this.treeUI.nodeValueInput.value.trim();

        if (!value) {
            alert("Ingresa un valor para el nodo raíz.");
            return;
        }

        if (!['+', '-', '*', '/', '^', '√'].includes(value)) {
            alert("La raíz del árbol debe ser un operador.");
            return;
        }

        this.treeUI.clearAll();
        this.expTree = new ExpressionTree();

        this.expTree.root = new Node(value);
        this.expTree.currentNode = this.expTree.root;
        this.expTree.parentStack = [];

        this.treeUI.updateCurrentNodeDisplay(value);
        this.treeUI.nodeValueInput.value = '';
        this.treeUI.drawTree(this.expTree.root);
    }

    /**
     * Agregar hijo
     */
    addChild(isLeft) {

        const value = this.treeUI.nodeValueInput.value.trim();

        if (!value || !this.expTree.currentNode) {
            alert("Ingresa un valor para el nodo.");
            return;
        }

        if (!['+', '-', '*', '/', '^', '√']
            .includes(this.expTree.currentNode.value)) {
            alert("Solo los operadores pueden tener hijos.");
            return;
        }

        if (!/^[a-zA-Z0-9]+$/.test(value) &&
            !['+', '-', '*', '/', '^', '√'].includes(value)) {
            alert("Valor inválido para el nodo.");
            return;
        }

        const newNode = new Node(value);

        if (isLeft) {
            if (this.expTree.currentNode.left) {
                alert("El nodo ya tiene un hijo izquierdo.");
                return;
            }
            this.expTree.currentNode.left = newNode;
        } else {
            if (this.expTree.currentNode.right) {
                alert("El nodo ya tiene un hijo derecho.");
                return;
            }
            this.expTree.currentNode.right = newNode;
        }

        // bajar si es operador
        if (['+', '-', '*', '/', '^', '√'].includes(value)) {
            this.expTree.parentStack.push(this.expTree.currentNode);
            this.expTree.currentNode = newNode;
        }

        this.treeUI.nodeValueInput.value = '';
        this.treeUI.updateCurrentNodeDisplay(this.expTree.currentNode.value);
        this.treeUI.drawTree(this.expTree.root);
    }

    addLeft() {
        this.addChild(true);
    }

    addRight() {
        this.addChild(false);
    }

    /**
     * Subir al padre
     */
    moveUp() {

        if (this.expTree.parentStack.length > 0) {
            this.expTree.currentNode = this.expTree.parentStack.pop();
            this.treeUI.updateCurrentNodeDisplay(this.expTree.currentNode.value);
            this.treeUI.drawTree(this.expTree.root);
        } else {
            alert("No hay un nodo padre.");
        }
    }

    /**
     * Bajar en el árbol
     */
    moveDown(direction) {

        if (!this.expTree.currentNode) {
            alert("No hay nodo actual.");
            return;
        }

        if (direction === 'left' && this.expTree.currentNode.left) {
            this.expTree.parentStack.push(this.expTree.currentNode);
            this.expTree.currentNode = this.expTree.currentNode.left;

        } else if (direction === 'right' && this.expTree.currentNode.right) {
            this.expTree.parentStack.push(this.expTree.currentNode);
            this.expTree.currentNode = this.expTree.currentNode.right;

        } else {
            alert(`No existe hijo ${direction}.`);
            return;
        }

        this.treeUI.updateCurrentNodeDisplay(this.expTree.currentNode.value);
        this.treeUI.drawTree(this.expTree.root);
    }

    treeToExpression(node = this.root) {

        if (!node) return "";

        // hoja
        if (!node.left && !node.right) {
            return node.value;
        }

        // raíz
        if (node.value === '√') {
            return `(${this.treeToExpression(node.left)}√${this.treeToExpression(node.right)})`;
        }

        return `(${this.treeToExpression(node.left)}${node.value}${this.treeToExpression(node.right)})`;
    }
    evaluateTree(node) {

    if (!node) return 0;

    // número
    if (!isNaN(node.value)) {
        return Number(node.value);
    }

    const left = this.evaluateTree(node.left);
    const right = this.evaluateTree(node.right);

    switch (node.value) {
        case '+': return left + right;
        case '-': return left - right;
        case '*': return left * right;
        case '/': return left / right;
        case '^': return Math.pow(left, right);
        case '√': return Math.sqrt(right); // raíz usa hijo derecho
    }
}
}
