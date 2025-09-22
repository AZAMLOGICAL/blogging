import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { sign, verify } from 'hono/jwt'
import { JwtTokenNotBefore } from 'hono/utils/jwt/types'

type Env = {
  Bindings:{
    DATABASE_URL : string,
    DATABASE_POOL_URL : string,
    JWT_SECRET : string
  },
  Variables:{
    userId:string
  }
}

export const blogRouter = new Hono<Env>();

// create the middle ware
blogRouter.use(async (c, next) => {
  const header = c.req.header("Authorization") || "";
  const token = header.split(" ")[1]
  const payload = await verify(token, c.env.JWT_SECRET);
  if(payload && typeof payload.id === "string"){
    c.set("userId", payload.id);
    await next();
  }else{
    c.status(403);
    return c.json({"error":"unauthorised"});
  }
})

blogRouter.post('/', async(c) =>{
    const prisma = new PrismaClient({
        datasourceUrl: c.env.DATABASE_POOL_URL,
    }).$extends(withAccelerate())

    const body = await c.req.json();
    const authorId = c.get("userId");

    const blog = await prisma.post.create({
        data:{
            title:body.title,
            content:body.content,
            authorId:authorId
        }
    })
  return c.json({id:blog.id})
})

blogRouter.put('/', async(c) =>{
    const prisma = new PrismaClient({
        datasourceUrl: c.env.DATABASE_POOL_URL,
    }).$extends(withAccelerate())

    const body = await c.req.json();

    const blog = await prisma.post.update({
        where:{
            id:body.id
        },
        data:{
            title:body.title,
            content:body.content,
        }
    })
  return c.text("updated post")
})

// router to get bulk articles
blogRouter.get('/bulk', async(c)=>{
    const prisma = new PrismaClient({
        datasourceUrl: c.env.DATABASE_POOL_URL,
    }).$extends(withAccelerate());

    try{
        const blogs = await prisma.post.findMany();

        return c.json({
            blogs
        })
    }catch(e){
        c.status(411);
        return c.json({error:"Internal server error"})
    }
})

// route to get an article of particular id
blogRouter.get('/:id', async(c)=>{
    const prisma = new PrismaClient({
        datasourceUrl: c.env.DATABASE_POOL_URL,
    }).$extends(withAccelerate())

    const id = c.req.param("id");


    try{
        const blog = await prisma.post.findFirst({
        where:{
            id:id
        },
    })
    return c.json({
        blog
    })
   }catch(e){
    c.status(411);
    return c.json({error:"Internal error"});
   }
})

