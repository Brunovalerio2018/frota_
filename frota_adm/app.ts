import express, { Application } from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

// Importar rotas
import indexRoutes from '../../FrotaDecaminhoes/frota_adm/src/routes';
import dashboardRoutes from '../../FrotaDecaminhoes/frota_adm/src/routes';
import vehiclesRoutes from '../../FrotaDecaminhoes/frota_adm/src/routes';

dotenv.config();

class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.config();
    this.routes();
  }

  private config(): void {
    this.app.set('port', process.env.PORT || 3002);
    
    // Middlewares
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(cookieParser());
    
    // Arquivos estáticos
    this.app.use(express.static(path.join(__dirname, '../public')));
  }

  private routes(): void {
    this.app.use('/', indexRoutes);
    this.app.use('/dashboard', dashboardRoutes);
    this.app.use('/veiculos', vehiclesRoutes);
    
    // 404
    this.app.use((req, res) => {
      res.status(404).sendFile(path.join(__dirname, '../views/404.html'));
    });
  }
}

export default new App().app;