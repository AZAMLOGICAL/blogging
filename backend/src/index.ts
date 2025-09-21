import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { sign } from 'hono/jwt'

type Env = {
  Bindings:{
    DATABASE_URL : string,
    DATABASE_POOL_URL : string,
    JWT_SECRET : string
  }
}

const app = new Hono<Env>()

// signup route
app.post('/api/v1/user/signup', async(c) =>{
  console.log("Database Pool url:", c.env.DATABASE_POOL_URL);
      const prisma = new PrismaClient({
        datasourceUrl: c.env.DATABASE_POOL_URL,
    }).$extends(withAccelerate())

    const body = await c.req.json();

    try{
        const user = await prisma.user.create({
        data:{
          email:body.email,
          password:body.password
        }
      })

      // get the token
      const token = await sign({id:user.id}, c.env.JWT_SECRET);
      return c.json({token})
    }catch(e){
      console.error("Signup error :", e);
      c.status(403);
      return c.json({"error":"Error while sign up"})
    }
})

// signin route
app.post('/api/v1/user/signin', (c) =>{
  return c.text('signin route')
})

app.post('/api/v1/blog', (c) =>{
  return c.text('post blog')
})

app.put('/api/v1/blog', (c) =>{
  return c.text('update blog')
})

app.get('/api/v1/blog/:id', (c)=>{
  const id = c.req.param('id')
  console.log(id)
  return c.text('get blog route')
})

app.get('/api/v1/blog/bulk', (c)=>{
  return c.text('get all blogs')
})

export default app;
