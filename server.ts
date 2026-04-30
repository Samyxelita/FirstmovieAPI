import express from 'express';
import type { Request, Response } from 'express';

const app = express();
app.use(express.json());


//Interface for declare types
interface Movie {
    id: number;
    title : string;
    genre : string;
    year : number;
}

//Array with only Movie objects
const movies : Movie[] = [
    { id: 1, title: 'Inception', genre: 'Sci-Fi', year: 2010 }
];

// Get all movies
app.get('/movies', (req: Request, res: Response) => {
    res.json(movies);
    console.log(movies);
});
app.listen(8000, () => console.log('Server running on port 8000'));
