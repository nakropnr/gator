# Gator is RSS feed aggregator

## It's a CLI tool that allows users to:
* Add RSS feeds from across the internet to be collected
* Store the collected posts in a PostgreSQL database
* Follow and unfollow RSS feeds that other users have added
* View summaries of the aggregated posts in the terminal, with a link to the full post

## How to run this CLI
 * Clone the repository
 * Install Node.js v22.15.0 (we recommend using NVM)
 * Install all dependencies using 
 npm install
 * Manually create a config file in your home directory, ~/.gatorconfig.json, with the following content: {
  "db_url": "postgres://username:password@localhost:5432/dbname"
} 
 * To run the CLI you can use
 npm run start <command>

## Command list
 * login
 * register
Register a new user
npm run start register <username>
 * reset
 * users
 * agg
fetch feeds from url in database
npm run start agg <time_between_req>
 * addfeed
Add a new RSS feed
npm run start addfeed <feed_name> <feed_url>
 * feeds
 * follow
Follow a feed
npm run start follow <feed_url>
 * following
 * unfollow
 * browse
browse the post in database
npm run start browse <limit>


