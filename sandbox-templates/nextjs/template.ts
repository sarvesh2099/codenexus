import { Template } from 'e2b'

export const template = Template()
  .fromImage('node:21-slim')
  .setUser('root')
  .setWorkdir('/')

  .runCmd('apt-get update && apt-get install -y curl && apt-get clean && rm -rf /var/lib/apt/lists/*')

  .runCmd('mkdir -p /home/user/nextjs-app')

  .copy('compile_page.sh', '/compile_page.sh')
  .runCmd('chmod +x /compile_page.sh')

  .setWorkdir('/home/user/nextjs-app')

  .runCmd('npx --yes create-next-app@16.2.9 . --yes')
  .runCmd('npx --yes shadcn@2.6.3 init --yes -b neutral --force')

  .setWorkdir('/home/user')

  .setUser('user')