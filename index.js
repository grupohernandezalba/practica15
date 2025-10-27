const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Estas en la página principal INICIO')
})

app.get('/about', (req, res) => {
  res.send('Estas en la página ACERCA DE')  
})

app.get('/contact', (req, res) => {
  res.send('Estas en la página CONTACTO')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})