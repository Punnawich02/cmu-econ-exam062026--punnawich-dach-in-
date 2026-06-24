import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient()

// GET All published and not deleted academic services
export async function GET() {
  return Response.json(await prisma.academicService.findMany(
    {
      where: {
        deleted_at: null,
        status: 'published'
      },
      orderBy: {
        service_year: 'desc'
      }
    }
  ))
}

// New academic service
export async function POST(req: Request) {
  try {
    const { title, description, responsibile_person, service_category, service_year, status } = await req.json()
    const newAcademicService = await prisma.academicService.create({
      data: {
        title,
        description,
        responsibile_person,
        service_category,
        service_year,
        status,
      },
    })
    return Response.json(newAcademicService)
  } catch (error) {
    return new Response(error as BodyInit, {
      status: 500,
    })
  }
}

// Soft Delete
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json()
    const newAcademicService = await prisma.academicService.update({
      where: {
        id
      },
      data: {
        deleted_at: new Date()
      }
    })
    return Response.json(newAcademicService)
  } catch (error) {
    return new Response(error as BodyInit, {
      status: 500,
    })
  }
}
