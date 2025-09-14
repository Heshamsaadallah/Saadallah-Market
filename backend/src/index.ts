import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import swaggerUi from 'swagger-ui-express';
import path from 'path';
import YAML from 'yamljs';

const app = express();
app.use(cors());
app.use(bodyParser.json());

const swaggerDocument = YAML.load(path.join(__dirname, '../..', 'openapi.yaml'));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

let products = [{id:1,name:'زيت زيتون',price:120}];
app.get('/api/products', (req,res)=>res.json(products));

const port = process.env.PORT || 4000;
app.listen(port, ()=>console.log('Backend running on', port));
