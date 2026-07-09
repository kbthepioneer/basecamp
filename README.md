# Web Development Project 5 - BaseCamp Dashboard

Submitted by: **Kevin Bayona-Galindo**

This web app: **BaseCamp is a two-feature national parks app powered by the NPS API. The Discover tab lets users randomly explore parks with a ban list and discovery history. The Dashboard tab displays a data dashboard of 50 national parks with summary statistics, a search bar, and a state filter.**

Time spent: **3** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - [x] The dashboard displays at least 10 unique items, one per row
  - [x] The dashboard includes at least two features in each row
- [x] **The useEffect() React hook and async/await syntax are used**
- [x] **The app dashboard includes at least three summary statistics**
  - [x] Total number of parks
  - [x] Number of free entry parks
  - [x] Number of states covered
  - [x] Average activities per park
- [x] **A search bar allows the user to search for an item in the fetched data**
  - [x] The search bar correctly filters items in the list
  - [x] The list dynamically updates as the user types
- [x] **An additional filter allows the user to restrict displayed items by category**
  - [x] State dropdown filter restricts items by state
  - [x] The dashboard list dynamically updates as the filter is adjusted

The following **optional** features are implemented:

- [x] Multiple filters can be applied simultaneously (search + state filter)

The following **additional** features are implemented:

* [x] Integrated with the existing BaseCamp Discover tab for a full park exploration experience
* [x] Visit link on each row opens the official NPS park page
* [x] Results count updates dynamically as filters are applied

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='https://github.com/user-attachments/assets/70c92acb-b30b-474a-a715-1b708d62460b' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ScreenToGif

## Notes

The main challenge was integrating the Dashboard as a second view inside the existing BaseCamp app without breaking the Discover tab's state. Used conditional rendering with a view state variable to switch between the two tabs cleanly.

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