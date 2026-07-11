# Web Development Project 6 - BaseCamp Dashboard Part 2

Submitted by: **Kevin Bayona-Galindo**

This web app: **BaseCamp is a full national parks discovery and data dashboard app powered by the NPS API. Features include a random park discoverer with ban list, a data dashboard with charts and filters, and a detail view for each park with React Router navigation.**

Time spent: **3** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Clicking on an item in the list view displays more details about it**
  - [x] Clicking on a park row navigates to the detail view
  - [x] Detail view includes extra information not in the dashboard (hours, contact, all activities, fees)
  - [x] The same header/nav is displayed in detail view
  - [x] Each detail view has a unique direct link (e.g. /park/yose)
- [x] **The app includes at least two unique charts**
  - [x] Bar chart showing top 10 parks by number of activities
  - [x] Pie chart showing free vs paid entry parks

The following **optional** features are implemented:

- [x] Dashboard includes summary statistics and filter descriptions
- [x] Users can toggle between different data visualizations
- [x] Dashboard contains a "Did you know?" insight explaining the data

The following **additional** features are implemented:

* [x] React Router with dynamic routes for each park using park code
* [x] Back button on detail page returns to dashboard
* [x] All 474 NPS managed sites displayed in dashboard
* [x] Recharts library used for data visualizations


## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='https://github.com/user-attachments/assets/918f4da2-957e-4072-ac3a-756a8fd86e37' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ScreenToGif

## Notes

The main challenge was setting up React Router alongside the existing tab navigation system. Solved it by wrapping the entire app in BrowserRouter and separating MainApp from the router wrapper component.

## License

    Copyright 2026 Kevin Bayona-Galindo

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.