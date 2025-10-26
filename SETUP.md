# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- RapidAPI account (free tier available)

## Setup Steps

### 1. Install Dependencies
```bash
cd "d:\Rahul PC Files\AI Career Guidance\project"
npm install
```

### 2. Get Your RapidAPI Key

1. Go to https://rapidapi.com/
2. Sign up for a free account
3. Navigate to https://rapidapi.com/letscrape/api/jsearch
4. Click "Subscribe to Test" (Free tier gives 100 requests/month)
5. Copy your API key from the dashboard

### 3. Create .env File

Create a file named `.env` in the `project` folder with the following content:

```env
VITE_RAPIDAPI_KEY=your_api_key_here
```

Replace `your_api_key_here` with the API key you copied from RapidAPI.

### 4. Run the Application

```bash
npm run dev
```

The application will start at http://localhost:5173

## Features Implemented

### ✅ Real Job Data Integration
- Fetches real jobs from JSearch API
- Stores jobs in browser localStorage
- Updates dashboard with real statistics

### ✅ India-Oriented Features
- **Salary Display**: Shows salaries in Rupees (₹) with Lakh format
- **Indian Cities**: Bangalore, Mumbai, Delhi/NCR, Hyderabad, Pune, Chennai, Kolkata, etc.
- **Remote Work**: Support for remote positions

### ✅ AI-Powered Matching
- Skill-based job matching
- Experience level filtering
- Recommendations for skill development

### ✅ Dynamic Dashboard
- Shows total jobs available
- New jobs posted this week
- Full-time vs part-time counts
- Remote opportunities count

## How to Use

1. **Start the App**: Run `npm run dev`
2. **Navigate to "Job Recommendations"** from the sidebar
3. **Click "Find AI-Matched Jobs"** button
4. Wait for jobs to load (first time may take longer)
5. **Filter Results**: Use location, salary, and experience filters
6. **View Dashboard**: Check the dashboard for updated statistics

## Troubleshooting

### Issue: API Key Error
**Solution**: Make sure your `.env` file is in the correct location and has the right API key.

### Issue: No Jobs Showing
**Solution**: 
- Check your internet connection
- Verify your RapidAPI key is valid
- Check browser console for errors
- Ensure you have sufficient API quota

### Issue: Salary Not Displaying
**Solution**: The API might return USD salaries. The system automatically converts to INR (₹) using an approximate rate of 83.

## Next Steps

### For Production Deployment

1. **MongoDB Integration**: 
   - Replace localStorage with MongoDB for permanent storage
   - Use the provided connection string: `mongodb+srv://rahul:makad123@cluster0.uxsbp.mongodb.net/job_postings`

2. **Backend API**:
   - Create an Express.js backend to handle API calls
   - Store jobs in MongoDB
   - Implement rate limiting and caching

3. **Enhanced Features**:
   - User authentication and profiles
   - Resume upload and parsing
   - Email notifications for new job matches
   - Saved jobs and applications tracking

## API Quota Management

The free tier of JSearch API includes:
- 100 requests per month
- 5 searches per minute

To optimize usage:
- Jobs are cached in localStorage
- Only fetch new jobs when explicitly requested
- Consider implementing pagination

## Support

For issues or questions:
- Check the browser console for error messages
- Review the README.md for detailed documentation
- Check RapidAPI documentation for API specifics

