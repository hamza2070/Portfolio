# Developer Portfolio

A modern, responsive portfolio template built with Next.js 16, React 19, and Tailwind CSS 4.

## Features

- Fully responsive design
- SEO optimized
- Contact form with email notifications via Resend
- Optional Telegram notifications
- Blog integration with dev.to
- Dark theme with animations
- Docker support

## Tech Stack

- Next.js 16.0.1
- React 19.2.0
- Tailwind CSS 4.x
- Resend (Email service)
- Lottie animations

## Installation

### Prerequisites

- Node.js 18.17 or later
- npm, pnpm, or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/developer-portfolio.git
cd developer-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure your `.env` file:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
RESEND_API_KEY=your_resend_api_key
EMAIL_ADDRESS=your-email@gmail.com
TELEGRAM_BOT_TOKEN=your_bot_token (optional)
TELEGRAM_CHAT_ID=your_chat_id (optional)
NEXT_PUBLIC_GTM=your_gtm_id (optional)
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### Email Setup (Resend)

1. Sign up at [Resend](https://resend.com)
2. Get your API key from the dashboard
3. Add the API key to your `.env` file
4. Add your email address to receive contact form submissions

### Telegram Setup (Optional)

1. Message [@BotFather](https://t.me/BotFather) on Telegram
2. Send `/newbot` and follow the prompts
3. Copy the bot token
4. Message [@userinfobot](https://t.me/userinfobot) to get your chat ID
5. Add both to your `.env` file

### Customize Your Content

Edit the data files in `utils/data/`:

- `personal-data.js` - Your personal information
- `experience.js` - Work experience
- `projects-data.js` - Your projects
- `skills.js` - Technical skills
- `educations.js` - Education background

Add your profile image to the `public/` directory.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in project settings
4. Deploy

### Docker

```bash
# Development
docker build -t portfolio:dev -f Dockerfile.dev .
docker run -p 3000:3000 portfolio:dev

# Production
docker build -t portfolio:prod -f Dockerfile.prod .
docker run -p 3000:3000 portfolio:prod
```

## License

MIT License - see LICENSE file for details.
