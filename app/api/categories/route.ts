import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import Cors from 'cors';

const prisma = new PrismaClient();

const cors = Cors({
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
});

function runMiddleware(req: NextApiRequest, res: NextApiResponse, fn: Function) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}

type Category = {
  id: number;
  name: string;
};

async function handler(req: NextApiRequest, res: NextApiResponse) {
  await runMiddleware(req, res, cors);

  switch (req.method) {
    case 'GET':
      try {
        const categories: Category[] = await prisma.category.findMany();
        res.status(200).json(categories);
      } catch (error) {
        res.status(500).json({ error: 'Failed to fetch categories' });
      }
      break;
    case 'POST':
      try {
        const { name } = req.body;
        if (!name) {
          return res.status(400).json({ error: 'Name is required' });
        }
        const newCategory: Category = await prisma.category.create({
          data: { name },
        });
        res.status(201).json(newCategory);
      } catch (error) {
        res.status(500).json({ error: 'Failed to create category' });
      }
      break;
    case 'PUT':
      try {
        const { id, name } = req.body;
        if (!id || !name) {
          return res.status(400).json({ error: 'ID and name are required' });
        }
        const updatedCategory: Category = await prisma.category.update({
          where: { id: Number(id) },
          data: { name },
        });
        res.status(200).json(updatedCategory);
      } catch (error) {
        res.status(500).json({ error: 'Failed to update category' });
      }
      break;
    case 'DELETE':
      try {
        const { id } = req.body;
        if (!id) {
          return res.status(400).json({ error: 'ID is required' });
        }
        await prisma.category.delete({
          where: { id: Number(id) },
        });
        res.status(204).end();
      } catch (error) {
        res.status(500).json({ error: 'Failed to delete category' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

export default handler;