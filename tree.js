// script/tree.js
import { Node } from './node.js';
import { tokenize } from './utils.js';

export class ExpressionTree {

    constructor() {
        this.root = null;
        this.currentNode = null;
        this.parentStack = [];
    }

    // ===============================
    // Construir árbol desde expresión
    // ===============================
    buildTreeFromExpression(expression) {
        this.root = this.buildTree(expression);
    }

    buildTree(expression) {
        const tokens = tokenize(expression);
        const postfix = this.infixToPostfix(tokens);
        return this.buildTreeFromPostfix(postfix);
    }

    // ===============================
    // INFIX → POSTFIX
    // ===============================
    infixToPostfix(tokens) {

        const stack = [];
        const output = [];

        const precedence = {
            '+': 1,
            '-': 1,
            '*': 2,
            '/': 2,
            '^': 4,
            '√': 4
        };

        // operadores asociativos derecha
        const rightAssociative = ['^', '√'];

        tokens.forEach(token => {

            // números o variables
            if (/^[a-zA-Z0-9]+$/.test(token)) {
                output.push(token);
            }

            // operadores
            else if (token in precedence) {

                while (
                    stack.length > 0 &&
                    stack[stack.length - 1] !== '(' &&
                    (
                        precedence[stack[stack.length - 1]] > precedence[token] ||
                        (
                            precedence[stack[stack.length - 1]] === precedence[token] &&
                            !rightAssociative.includes(token)
                        )
                    )
                ) {
                    output.push(stack.pop());
                }

                stack.push(token);
            }

            else if (token === '(') {
                stack.push(token);
            }

            else if (token === ')') {
                while (stack.length && stack[stack.length - 1] !== '(') {
                    output.push(stack.pop());
                }
                stack.pop();
            }
        });

        while (stack.length > 0) {
            output.push(stack.pop());
        }

        return output;
    }

    // ===============================
    // POSTFIX → ÁRBOL
    // ===============================
    buildTreeFromPostfix(postfix) {

        const treeStack = [];
        const operators = ['+', '-', '*', '/', '^', '√'];

        postfix.forEach(token => {

            if (operators.includes(token)) {

                const node = new Node(token);

                // ✅ raíz cuadrada / n-ésima
                if (token === '√') {

                    const right = treeStack.pop();
                    let left = treeStack.pop();

                    // si no hay índice → raíz cuadrada
                    if (!left) {
                        left = new Node('2');
                    }

                    node.left = left;
                    node.right = right;

                } else {

                    node.right = treeStack.pop();
                    node.left = treeStack.pop();
                }

                treeStack.push(node);

            } else {
                treeStack.push(new Node(token));
            }
        });

        return treeStack.pop();
    }

    // ===============================
    // RECORRIDO INORDER
    // ===============================
    inorderTraversal(node) {

        if (!node) return [];

        const left = this.inorderTraversal(node.left);
        const right = this.inorderTraversal(node.right);

        if (['+', '-', '*', '/', '^', '√'].includes(node.value)) {
            return ['(', ...left, node.value, ...right, ')'];
        }

        return [...left, node.value, ...right];
    }
}