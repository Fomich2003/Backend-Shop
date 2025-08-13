const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const productRouter = require("./routes/product-route.js")
const clientRouter = require("./routes/client-route.js")
const orderRouter = require("./routes/order-router.js")
const moderatorRouter = require("./routes/moderator-route.js")
const commentRouter = require("./routes/comment-route.js")
const createBaseModer = require("./utils/createBaseModer.js")
const statisticRouter = require("./routes/statistic-route.js")
const galleryRouter = require("./routes/gallery-route.js")
const app = express()
const path = require("path")

async function main() {
	await mongoose.connect("mongodb+srv://HACKER228:fomka111@dimasdisk.4uvhh.mongodb.net/Shop")
}

app.use(express.json())
app.use(cors())


app.get("/", async (req, res) => {
	res.send("Hello user! Your connect to DimaAPI")
})
app.use('/media', express.static(path.join(__dirname, 'assets')))

app.use("/products", productRouter)
app.use("/clients", clientRouter)
app.use("/orders", orderRouter)
app.use("/moderators", moderatorRouter)
app.use("/comments", commentRouter)
app.use("/statistic", statisticRouter)
app.use("/gallery", galleryRouter)

app.use("*", async (req, res) => {
	res.send("This route is not defined!")
})

main().then(() => {
	console.log("MongoDB connected!")

	createBaseModer().then(data => {
		console.log(data)
	})
})

app.listen(5000, () => console.log("Server was started on port 5000"))


