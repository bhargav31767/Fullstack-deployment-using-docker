 
// C:\Users\reddy\cloudchat-app\backend\prisma\seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
// In a real app, use bcrypt to hash passwords! This is for easy testing only.
const TEST_PASSWORD_HASH = 'password123'; 

async function main() {
  console.log(`Start seeding ...`);

  // 1. Create a Test User
  const testUser = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      username: 'DemoUser',
      email: 'test@example.com',
      passwordHash: TEST_PASSWORD_HASH,
      avatarUrl: `https://${process.env.S3_BUCKET_NAME}.s3.amazonaws.com/default/default-avatar.png` // Using S3 URL
    },
  });
  console.log(`Created/Updated user with id: ${testUser.id}`);

  // 2. Create a Sample Post
  const samplePost = await prisma.post.upsert({
    where: { id: 1 }, 
    update: { title: 'First Post on CloudChat!', content: 'Welcome to the forum! This content is loaded from RDS.' },
    create: {
      userId: testUser.id,
      title: 'First Post on CloudChat!',
      content: 'Welcome to the forum! This content is loaded from RDS. If you can see this, your EC2, RDS, and Backend connection is WORKING!',
    },
  });
  console.log(`Created/Updated post with id: ${samplePost.id}`);

  // 3. Create a Sample Comment
   await prisma.comment.create({
    data: {
      userId: testUser.id,
      postId: samplePost.id,
      content: 'I am the first comment! Everything looks great!',
    },
  });

  console.log(`Seeding finished.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });