// script/main.js
import { ExpressionTreeController } from './expression-tree-controller.js';


// Inicializar el controlador.
const controller = new ExpressionTreeController();

document.getElementById("btn-calcular")
    .addEventListener("click", () => {
        controller.calculateManualTree();
    });
// Vincular funciones globales al objeto window.
window.buildTreeFromExpression = () => controller.buildTreeFromExpression();
window.startBuildingTree = () => controller.startBuildingTree();
window.addLeft = () => controller.addLeft();
window.addRight = () => controller.addRight();
window.moveUp = () => controller.moveUp();
window.moveDown = (direction) => controller.moveDown(direction);
window.clearAll = () => {
    controller.clearAll(); // Llama al método del controlador


    
};