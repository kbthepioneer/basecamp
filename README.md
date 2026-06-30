# Web Development Project 4 - BaseCamp 🏔️

Submitted by: **Kevin Bayona-Galindo**

This web app: **BaseCamp is a national park discovery app powered by the National Park Service API. Users can randomly discover parks, view photos, descriptions, states, activities, and entrance fees. Users can ban attributes to filter future results, and their history and ban list persist across sessions using localStorage.**

Time spent: **3** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **A Discover button creates a new API fetch request and displays at least three attributes and an image**
  - [x] A photo of the park is displayed
  - [x] Park name, description, state, activity, and entrance fee are displayed
  - [x] Attributes match the displayed image
- [x] **Only one result is viewable at a time**
- [x] **API call results appear random to the user**
- [x] **Clicking on a displayed attribute adds it to the ban list**
  - [x] State is clickable and adds to ban list
  - [x] Activity is clickable and adds to ban list
  - [x] Clicking a ban list item removes it
  - [x] Banned attributes prevent future results with that attribute

The following **optional** features are implemented:

- [x] Multiple types of attributes are clickable (state AND activity)
- [x] Users can see a stored history of previously viewed parks
  - [x] History updates each time Discover is clicked
  - [x] Clicking a history thumbnail re-displays that park

The following **additional** features are implemented:

* [x] Ban list and history persist across page refreshes using localStorage
* [x] "View on Map" button opens the park in Google Maps
* [x] Clear history button to reset discovery history
* [x] Park counter showing total parks discovered

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='YOUR_GIF_LINK_HERE' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ScreenToGif

## Notes

The main challenge was implementing the ban list filtering logic inside the fetch loop — using a while loop to keep fetching until a non-banned park was found. Also learned how to use localStorage with React's useState initializer function to persist state across sessions.

## License

    Copyright 2026 Kevin Bayona

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.