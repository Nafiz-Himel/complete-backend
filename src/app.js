// import express from 'express';
const express = require('express')
const app = express()


const notes = []

app.use(express.json())

app.post('/notes', (req,res) =>{

    // console.log(req.body)
    notes.push(req.body)

    res.status(201).json({
        message: "note created successfully"
    })
})


app.get('/notes', (req,res) =>{

    res.status(200).json({
        message: "notes fetched successfully",
        notes: notes
    })
})

app.delete('/notes/:index', (req,res)=>{
    const index = req.params.index

    delete notes[index]

    res.status(200).json({
        message: "note deleted successfully"
    })
})

//dK50njn0Yz1n2YSd
//mongodb+srv://yt:dK50njn0Yz1n2YSd@yt-complete-backend.mbxroi8.mongodb.net/

app.patch("/notes/:index", (req,res) =>{
    const index = req.params.index
    const {title,description} = req.body
    // const title = req.body.title

    // notes[index].description = description
    // notes[index].title = title
    Object.assign(notes[index], req.body);
    res.status(200).json({
        message: "note updated successfully"
    })
})


module.exports = app;
