
import { Router } from "express";

import kurslarController from "../controller/kurslar.controller.js";
import kiberController from "../controller/kiber.controller.js";
import startJuniorController from "../controller/startjunior.controller.js";
import dasturlashFoundationController from "../controller/dasturlashFoundation.controller.js";
import fullStackController from "../controller/fullStack.controller.js";
import aiCodingController from "../controller/aiCoding.controller.js";
import suniyIntellektController from "../controller/suniyIntellekt.controller.js";
import machineLearningController from "../controller/machineLearning.controller.js";
import dataAnalitikaController from "../controller/dataAnalitika.controller.js";
import smmProController from "../controller/smmPro.controller.js";
import videografiyaController from "../controller/videografiya.controller.js";
import mobilografiyaController from "../controller/mobilografiya.controller.js";
import aiDizaynController from "../controller/aiDizayn.controller.js";



const kurslarRouter=new Router()


kurslarRouter
    .get('/', kurslarController.getAll)
    .get('/kiberxavfsizlik', kiberController.getAll)
    .get('/kiberxavfsizlik/:id', kiberController.getById)
    .post('/kiberxavfsizlik', kiberController.create)
    .put('/kiberxavfsizlik/:id', kiberController.update)
    .delete('/kiberxavfsizlik/:id', kiberController.delete)

    .get('/startjunior', startJuniorController.getAll)
    .get('/startjunior/:id', startJuniorController.getById)
    .post('/startjunior', startJuniorController.create)
    .put('/startjunior/:id', startJuniorController.update)
    .delete('/startjunior/:id', startJuniorController.delete)

    .get('/dasturlashfoundation', dasturlashFoundationController.getAll)
    .get('/dasturlashfoundation/:id', dasturlashFoundationController.getById)
    .post('/dasturlashfoundation', dasturlashFoundationController.create)
    .put('/dasturlashfoundation/:id', dasturlashFoundationController.update)
    .delete('/dasturlashfoundation/:id', dasturlashFoundationController.delete)

    .get('/fullstack', fullStackController.getAll)
    .get('/fullstack/:id', fullStackController.getById)
    .post('/fullstack', fullStackController.create)
    .put('/fullstack/:id', fullStackController.update)
    .delete('/fullstack/:id', fullStackController.delete)

    .get('/aicoding', aiCodingController.getAll)
    .get('/aicoding/:id', aiCodingController.getById)
    .post('/aicoding', aiCodingController.create)
    .put('/aicoding/:id', aiCodingController.update)
    .delete('/aicoding/:id', aiCodingController.delete)

    .get('/suniyintellektasoslari', suniyIntellektController.getAll)
    .get('/suniyintellektasoslari/:id', suniyIntellektController.getById)
    .post('/suniyintellektasoslari', suniyIntellektController.create)
    .put('/suniyintellektasoslari/:id', suniyIntellektController.update)
    .delete('/suniyintellektasoslari/:id', suniyIntellektController.delete)

    .get('/machinelearning', machineLearningController.getAll)
    .get('/machinelearning/:id', machineLearningController.getById)
    .post('/machinelearning', machineLearningController.create)
    .put('/machinelearning/:id', machineLearningController.update)
    .delete('/machinelearning/:id', machineLearningController.delete)

    .get('/dataanalitika', dataAnalitikaController.getAll)
    .get('/dataanalitika/:id', dataAnalitikaController.getById)
    .post('/dataanalitika', dataAnalitikaController.create)
    .put('/dataanalitika/:id', dataAnalitikaController.update)
    .delete('/dataanalitika/:id', dataAnalitikaController.delete)

    .get('/smmpro', smmProController.getAll)
    .get('/smmpro/:id', smmProController.getById)
    .post('/smmpro', smmProController.create)
    .put('/smmpro/:id', smmProController.update)
    .delete('/smmpro/:id', smmProController.delete)

    .get('/videografiya', videografiyaController.getAll)
    .get('/videografiya/:id', videografiyaController.getById)
    .post('/videografiya', videografiyaController.create)
    .put('/videografiya/:id', videografiyaController.update)
    .delete('/videografiya/:id', videografiyaController.delete)

    .get('/mobilografiya', mobilografiyaController.getAll)
    .get('/mobilografiya/:id', mobilografiyaController.getById)
    .post('/mobilografiya', mobilografiyaController.create)
    .put('/mobilografiya/:id', mobilografiyaController.update)
    .delete('/mobilografiya/:id', mobilografiyaController.delete)

    .get('/aidizayn', aiDizaynController.getAll)
    .get('/aidizayn/:id', aiDizaynController.getById)
    .post('/aidizayn', aiDizaynController.create)
    .put('/aidizayn/:id', aiDizaynController.update)
    .delete('/aidizayn/:id', aiDizaynController.delete)

    .get('/:id', kurslarController.getById)
    .post('/', kurslarController.create)
    .put('/:id', kurslarController.update)
    .delete('/:id', kurslarController.delete);




export {
    kurslarRouter
}
