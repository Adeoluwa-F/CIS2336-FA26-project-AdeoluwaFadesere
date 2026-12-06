const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

document.addEventListener('DOMContentLoaded', () => {
  const sectionA = document.getElementById('sectionA');
  const sectionB = document.getElementById('sectionB');
  const sectionC = document.getElementById('sectionC');
});