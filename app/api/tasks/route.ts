import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient, Task } from '@prisma/client';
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

async function handler(req: NextApiRequest, res: NextApiResponse) {
  await runMiddleware(req, res, cors);

  try {
    switch (req.method) {
      case 'GET':
        const tasks: Task[] = await prisma.task.findMany();
        return res.status(200).json(tasks);

      case 'POST':
        const { title, category } = req.body;
        if (!title) {
          return res.status(400).json({ error: 'Title is required' });
        }
        const newTask: Task = await prisma.task.create({
          data: {
            title,
            category,
          },
        });
        return res.status(201).json(newTask);

      case 'PUT':
        const { id, ...updateData } = req.body;
        if (!id) {
          return res.status(400).json({ error: 'Task ID is required' });
        }
        const updatedTask: Task = await prisma.task.update({
          where: { id },
          data: updateData,
        });
        return res.status(200).json(updatedTask);

      case 'DELETE':
        const { taskId } = req.body;
        if (!taskId) {
          return res.status(400).json({ error: 'Task ID is required' });
        }
        await prisma.task.delete({
          where: { id: taskId },
        });
        return res.status(204).end();

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

export default handler;