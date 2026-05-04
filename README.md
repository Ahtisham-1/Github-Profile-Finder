# GitHub Profile Finder

A vanilla JavaScript app that searches real GitHub profiles using the GitHub API.

## Features
- Search any GitHub username and view their profile data
- Recent searches saved to localStorage — persist on refresh
- Click any recent search to reload that profile instantly
- Duplicate search prevention
- Error handling for empty input and invalid usernames

## Tech Used
- Vanilla JavaScript
- GitHub REST API
- localStorage

## How to Use
1. Type a GitHub username in the search box
2. Click Search
3. Profile data appears instantly
4. Recent searches appear below — click any to reload

## API
```
https://api.github.com/users/USERNAME
```
No API key required.
