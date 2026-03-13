import express from "express"
import fs from "fs"

const router = express.Router()

const data = fs.readFileSync("lista.json", "utf8")
const bancos = JSON.parse(data) 
    



router.get("/", (req, res) => {
 res.send("Bienvenido al servidor de bancos V1")
})


router.get("/bancos", (req, res) => {
 res.json(bancos)
})

router.get("/bancos/:id", (req, res) => {
 const id = Number(req.params.id)
 const banco = bancos.bancos.find(b => b.id === id)

 if (banco) {
    res.json(banco)
   
 } else {
    res.send("Banco no encontrado")
 }
})

router.get("/bancos/:id/personas", (req, res) => {
 const banco = bancos.bancos.find(b => b.id == req.params.id)

 if (banco) {
    res.json(banco.personas)
 } else {
    res.send("Banco no encontrado")
 }
})

// persona específica de un banco
router.get("/bancos/:id/personas/:idpersonas", (req, res) => {

    const id = Number(req.params.id)
    const idpersonas = Number(req.params.idpersonas)

    const banco = bancos.bancos.find(b => b.id === id)

    if (!banco) {
        return res.send("Banco no encontrado")
    }

    const persona = banco.personas.find(p => p.id === idpersonas)

    if (persona) {
       res.json(persona)
    }
        else {
         res.send("Persona no encontrada")
    }

})

// Agregar un banco
router.post("/bancos", (req, res) => {
    const nuevoBanco = req.body
    bancos.bancos.push(nuevoBanco)
    fs.writeFileSync("lista.json", JSON.stringify(bancos, null, 2))
    res.json(nuevoBanco)
})

// agregar persona a un banco
router.post("/bancos/:id/personas", (req, res) => {


    const banco = bancos.bancos.find(b => b.id == req.params.id)

    if (!banco) {
        return res.send("Banco no encontrado")
    }

    
    banco.personas.push(req.body)
    fs.writeFileSync("lista.json", JSON.stringify(bancos, null, 2))
    res.json(req.body)
})

export default router