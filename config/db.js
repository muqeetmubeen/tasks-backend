import pkg from "@prisma/client";

const { PrismaClient } = pkg;

const prisma = new PrismaClient();

export default prisma;

/*import 'dotenv/config'
import {PrismaNeon} from '@prisma/adapter-neon'
import { PrismaClient} from '@prisma/client'

const ConnectionString = process.env.DATABASE_URL

const adapter = new PrismaNeon({ConnectionString})
const prisma = new PrismaClient({adapter})

export default prisma
*/