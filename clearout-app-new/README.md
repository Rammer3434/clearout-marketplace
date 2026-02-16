# 🏘️ Clearout Marketplace - Full Stack Application

**Surrey & Vancouver's Verified Digital Yard Sale**

This is your complete, working Clearout marketplace application built with Next.js and Supabase.

---

## 🎯 What This Is

A fully functional marketplace where verified users can:
- Post everyday items for sale (under $500)
- Browse local listings in Surrey/Vancouver
- Message sellers
- Track earnings in dashboard
- Pay $1 per sale + optional $1 featured boost

---

## 🤖 Working with AI Agents (Your Partnership Model)

This codebase is designed to be **AI-friendly**. You can use Claude or other AI assistants to:
- Add new features
- Fix bugs
- Modify styling
- Update business logic
- Understand how things work

**How to ask for help:**
1. Upload this entire folder to Claude
2. Describe what you want: "Add a favorites feature" or "Fix the search"
3. Claude will modify the code
4. You download and redeploy

---

## 📁 Project Structure

```
clearout-app/
├── app/                    # All your pages (Next.js App Router)
│   ├── page.tsx           # Homepage
│   ├── browse/            # Browse listings page
│   ├── create/            # Create listing page
│   ├── dashboard/         # Seller dashboard
│   ├── login/             # Login page
│   └── layout.tsx         # Shared layout
├── components/            # Reusable components
│   ├── Navigation.tsx     # Top navigation bar
│   ├── ListingCard.tsx    # Individual listing card
│   └── ...
├── lib/                   # Utilities and configs
│   ├── supabase.ts        # Supabase client setup
│   └── types.ts           # TypeScript types
├── public/                # Static files (images, etc.)
└── package.json           # Dependencies
```

---

## 🚀 Getting Started (First Time Setup)

### Step 1: Install Node.js
1. Go to https://nodejs.org
2. Download LTS version (20.x)
3. Install it (just click next, next, next)
4. Verify: Open terminal/command prompt, type: `node --version`

### Step 2: Set Up Supabase (Your Database)
1. Go to https://supabase.com
2. Sign up (free)
3. Click "New Project"
4. Name it: `clearout-marketplace`
5. Choose region: `West US` (closest to Vancouver)
6. Save your password somewhere safe!
7. Wait 2 minutes for database to spin up

### Step 3: Get Your Supabase Keys
1. In Supabase, go to Settings → API
2. Copy these two values:
   - **Project URL** (looks like: `https://xxx.supabase.co`)
   - **anon/public key** (long string starting with `eyJ...`)

### Step 4: Configure This Project
1. In the `clearout-app` folder, create a file called `.env.local`
2. Add these lines (paste your real keys):
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 5: Set Up the Database Tables
1. In Supabase, click "SQL Editor"
2. Copy the SQL from `SUPABASE_SETUP.sql` (in this folder)
3. Paste and click "Run"
4. This creates all your tables (users, listings, messages, etc.)

### Step 6: Run the App Locally
```bash
# Open terminal in clearout-app folder
npm install          # Install dependencies (takes 2-3 minutes)
npm run dev          # Start the development server
```

5. Open browser to `http://localhost:3000`
6. You should see your Clearout homepage! 🎉

---

## 📤 Deploying to Production (Making It Live)

### Option A: Vercel (Recommended - Easy)
1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "New Project"
4. Import this folder
5. Add your environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click Deploy
7. Done! You'll get a URL like `clearout.vercel.app`

### Option B: Netlify (Alternative)
1. Build the project: `npm run build`
2. The `out` folder contains your site
3. Drag to Netlify like before
4. Add environment variables in Netlify settings

---

## 🔧 Common Tasks (How to Use This with AI)

### Adding a New Feature
1. Describe to Claude: "I want to add a rating system for sellers"
2. Claude will create/modify the necessary files
3. Test locally with `npm run dev`
4. Deploy when it works

### Fixing a Bug
1. Tell Claude: "When users upload images, they get an error"
2. Include any error messages you see
3. Claude will debug and fix
4. Test and deploy

### Changing Design
1. Ask Claude: "Make all buttons more rounded and colorful"
2. Claude will update the styling
3. Check locally, deploy if you like it

### Understanding Code
1. Ask Claude: "Explain how the listing creation works"
2. Claude will walk through the code
3. You learn how your app works!

---

## 📊 Database Structure

Your Supabase database has these tables:

**profiles** - User information
- id, email, full_name, verified, created_at

**listings** - All marketplace listings
- id, title, description, price, category, condition, location, seller_id, images, featured, status, created_at

**messages** - Buyer-seller communication
- id, listing_id, sender_id, receiver_id, content, created_at

**transactions** - Payment tracking
- id, listing_id, seller_id, buyer_id, amount, fee_type, created_at

---

## 💰 Monetization (How You Make Money)

**Built-in revenue streams:**
1. **$1 transaction fee** - Automatically tracked when listing marked "sold"
2. **$1 featured boost** - Users can pay to feature their listing for 24 hours

**To enable payments:**
- You'll need to integrate Stripe
- Ask Claude: "Add Stripe payment for featured listings and transaction fees"

---

## 🆘 Getting Help

**If you're stuck:**
1. Read the error message carefully
2. Ask Claude with full context
3. Check Supabase dashboard for database issues
4. Verify your `.env.local` file has correct keys

**For AI agents:**
- Always include relevant file names
- Describe what you expect vs what happens
- Share error messages in full

---

## 🎓 Learning Resources

As you work with this:
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **React Basics**: https://react.dev/learn

But honestly, just ask Claude to explain anything! That's your partnership model.

---

## 🚦 Roadmap

**Phase 1 (Current)** ✅
- Basic auth
- Create/browse listings
- User dashboard

**Phase 2 (Next)** 🎯
- Messaging system
- Image uploads
- Search and filters

**Phase 3 (Future)** 🔮
- Stripe payments
- Email notifications
- Mobile app (React Native)

---

## 📝 Important Notes

1. **Never commit `.env.local`** - Contains secret keys
2. **Test locally first** - Always run `npm run dev` before deploying
3. **Backup database** - Export from Supabase regularly
4. **Monitor errors** - Check Vercel/Netlify logs if issues
5. **Update dependencies** - Run `npm update` monthly

---

## 🤝 Your AI Partnership

Remember: You're not alone! This codebase is designed so:
- Files are clearly named
- Code has helpful comments
- Structure is logical
- AI can easily understand and modify it

**You handle:** Business, users, growth
**AI handles:** Code, bugs, features

Together, you've got this! 🚀

---

## 📞 Emergency Contacts

**If site goes down:**
1. Check Vercel/Netlify status
2. Check Supabase dashboard
3. Look at deployment logs
4. Ask Claude with error details

**For critical issues:**
- Consider hiring a freelance dev (Upwork, Fiverr)
- They can use this codebase immediately
- Clean code = easy handoff

---

Built with ❤️ for Surrey & Vancouver's community marketplace
