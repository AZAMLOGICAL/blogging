import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { sign, verify } from 'hono/jwt'
import { signupInput } from '@ermazam/blogging-common';

type Env = {
  Bindings:{
    DATABASE_URL : string,
    DATABASE_POOL_URL : string,
    JWT_SECRET : string
  }
}

export const userRouter = new Hono<Env>();

// signup route
userRouter.post('signup', async(c) =>{
      const prisma = new PrismaClient({
        datasourceUrl: c.env.DATABASE_POOL_URL,
    }).$extends(withAccelerate())

    const body = await c.req.json();
    const success = signupInput.safeParse(body);
    console.log("Sucess", success);
    if(!success.success){
        c.status(411);
        return c.json({
            message:"Wrong inputs"
        })
    }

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
userRouter.post('signin', async(c) =>{
  const prisma = new PrismaClient({
    datasourceUrl: c.env.DATABASE_POOL_URL,
  }).$extends(withAccelerate());

  const body = await c.req.json();

  try{
    const user = await prisma.user.findUnique({
      where:{
        email : body.email,
        password : body.password
      }
    })

    if(!user){
      c.status(403);
      return c.json({"error":"User does not exist"})
    }else{
      const jwt = await sign({id:user.id}, c.env.JWT_SECRET);
      return c.json({jwt})
    }
  }catch(e){
    c.status(403)
    return c.json({"error" : "Error while sign in"})
  }
})