import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { sign, verify } from 'hono/jwt'
import { userRouter }  from './routes/user';
import { blogRouter } from './routes/blog';


type Env = {
  Bindings:{
    DATABASE_URL : string,
    DATABASE_POOL_URL : string,
    JWT_SECRET : string
  }
}

export const app = new Hono<Env>()

app.route('/api/v1/user', userRouter);
app.route('/api/v1/blog', blogRouter);

export default app;
