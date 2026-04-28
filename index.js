import express from "express";
import swaggerUi from "swagger-ui-express";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const swaggerDocument = require("./swagger-output.json");
// derfsd

// fdffgddfd

// ereerte
const app = express();

app.use(express.json());

// Swagger UI documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// In-memory data arrays
const snacks = [
        { id: 1, name: "Chips", price: 2.99, quantity: 50 },
        { id: 2, name: "Cookies", price: 3.49, quantity: 30 },
        { id: 3, name: "Candy Bar", price: 1.25, quantity: 80 },
        { id: 4, name: "Pretzels", price: 4.49, quantity: 40 },
        { id: 5, name: "Popcorn", price: 1.99, quantity: 60 },
        { id: 6, name: "Granola Bar", price: 2.5, quantity: 70 },
        { id: 7, name: "Trail Mix", price: 5.99, quantity: 25 },
        { id: 8, name: "Gummy Bears", price: 3.25, quantity: 90 },
        { id: 9, name: "Beef Jerky", price: 7.99, quantity: 15 },
        { id: 10, name: "Rice Cakes", price: 3.99, quantity: 35 },
];

const electronics = [
        { id: 1, name: "Headphones", price: 29.99, quantity: 20 },
        { id: 2, name: "USB Cable", price: 9.99, quantity: 100 },
        { id: 3, name: "Mouse", price: 19.99, quantity: 45 },
        { id: 4, name: "Keyboard", price: 49.99, quantity: 30 },
        { id: 5, name: "Webcam", price: 39.99, quantity: 25 },
        { id: 6, name: "USB Hub", price: 14.99, quantity: 60 },
        { id: 7, name: "Monitor Stand", price: 24.99, quantity: 15 },
        { id: 8, name: "HDMI Cable", price: 7.99, quantity: 80 },
        { id: 9, name: "Power Bank", price: 34.99, quantity: 35 },
        { id: 10, name: "Phone Charger", price: 12.99, quantity: 90 },
];

const phones = [
        { id: 1, name: "phone 1", price: 299.99, quantity: 20 },
        { id: 2, name: "phone 2", price: 399.99, quantity: 100 },
        { id: 3, name: "iphone 15", price: 849.99, quantity: 45 },
        { id: 4, name: "phoney", price: 49.99, quantity: 30 },
        { id: 5, name: "phone 4", price: 429.99, quantity: 25 },
        { id: 6, name: "phone 5", price: 519.99, quantity: 60 },
        { id: 7, name: "phone 6", price: 599.99, quantity: 15 },
        { id: 8, name: "phone 7", price: 649.99, quantity: 80 },
        { id: 9, name: "Phone 8", price: 719.99, quantity: 35 },
        { id: 10, name: "Phone 9", price: 1112.99, quantity: 90 },
];

// ============================================================
// TODO: Implement the routes below
// ============================================================

// GET /snacks - return all snacks as JSON
// Optional query params:
//   ?maxPrice=<number> - filter items where price <= maxPrice (return error JSON if invalid/negative)
//   ?sort=asc|desc     - sort results by price (return error JSON if invalid value)
//   When both are provided, filter first then sort
app.get("/snacks", (req, res) => {
        return res.json(snacks);
        // TODO: Implement this route
});

// GET /electronics - return all electronics as JSON
// Same query param support as /snacks
app.get("/electronics", (req, res) => {
        return res.json(electronics);
        // TODO: Implement this route
});

// GET /snacks/:id - return a single snack by ID
// If found: return the snack object as JSON
// If not found: return { "error": "Item not found" }
app.get("/snacks/:id", (req, res) => {
        const snack = snacks.find((item) => item.id === Number(req.params.id));
        snack ? res.json(snack) : res.json({ error: "Item not found" });

        // TODO: Implement this route
        // Hint: use req.params.id to get the ID from the URL
        // Hint: use Number() to convert the string ID to a number
        // Hint: use .find() to search the snacks array
});

// GET /electronics/:id - return a single electronic by ID
// Same behavior as /snacks/:id but searches the electronics array
app.get("/electronics/:id", (req, res) => {
        // TODO: Implement this route
        const thing = electronics.find(
                (item) => item.id === Number(req.params.id),
        );
        if (thing) {
                return res.json(thing);
        }
        return res.json({ error: "Item not found" });
});

// GET / - return all products
// Without query params: return { snacks: [...], electronics: [...] }
// With ?category=snacks: return only the snacks array
// With ?category=electronics: return only the electronics array
// With invalid category: return { "error": "Invalid category. Use 'snacks' or 'electronics'." }
// Also supports ?maxPrice= and ?sort= (same rules as collection endpoints)
app.get("/phones", (req, res) => {
        return res.json(phones);
        // TODO: Implement this route
});

app.get("/phones/:id", (req, res) => {
        // TODO: Implement this route
        const thing = phones.find((item) => item.id === Number(req.params.id));
        if (thing) {
                return res.json(thing);
        }
        return res.json({ error: "Item not found" });
});

app.get("/", (req, res) => {
        const { category, maxPrice, sort } = req.query;

        const categories = { snacks, electronics, phones };

        let hold;
        if (category) {
                if (!categories[category]) {
                        return res.json({
                                error: "Invalid category. Use 'snacks', 'electronics', or 'phones'.",
                        });
                }
                hold = [...categories[category]];
        } else {
                hold = [...snacks, ...electronics, ...phones];
        }

        if (maxPrice) {
                const check = Number(maxPrice);
                if (!check || check < 0) {
                        return res.json({ error: "Invalid maxPrice value." });
                }
                hold = hold.filter((item) => item.price <= check);
        }

        if (sort) {
                const sorters = {
                        name: (a, b) => a.name.localeCompare(b.name),
                        price: (a, b) => a.price - b.price,
                        quantity: (a, b) => a.quantity - b.quantity,
                };
                if (!sorters[sort]) {
                        return res.json({ error: "Invalid sort property." });
                }
                hold = hold.sort(sorters[sort]);
        }

        return res.json(hold);
});

// ============================================================
// Server startup
// ============================================================
const PORT = 3000;
if (process.env.NODE_ENV !== "test") {
        app.listen(PORT, () => {
                console.log(`Server is running on port ${PORT}`);
        });
}

export default app;
