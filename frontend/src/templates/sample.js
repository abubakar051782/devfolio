// Example person shown on the public pages (landing page and template gallery).
// Logged-in users always see their own data from MySQL.
export const samplePortfolio = {
  full_name: 'Sana Iqbal',
  professional_title: 'Full stack developer',
  bio: 'I build web applications with React and PHP. I enjoy turning a messy process into a simple screen, and I care about code that the next person can read.\n\nI am in my final year of computer science and open to junior roles.',
  profile_image: '',
  email: 'sana@example.com',
  phone: '',
  location: 'Lahore',
  github: 'https://github.com/example',
  linkedin: 'https://linkedin.com/in/example',
  website: '',
  template: 'modern',
  theme_color: '#e0483e',
  skills: ['React', 'JavaScript', 'PHP', 'MySQL', 'Git', 'Bootstrap'].map((skill_name, id) => ({ id, skill_name })),
  education: [
    { id: 1, institution: 'Example University', degree: 'BS', field_of_study: 'Computer Science', start_year: 2023, end_year: 2027, description: '' },
  ],
  projects: [
    { id: 1, title: 'Clinic Queue', description: 'Patients take a number on their phone and see how long the wait is.', technologies: 'React, PHP, MySQL', github_link: 'https://github.com/example', demo_link: '', image: '' },
    { id: 2, title: 'Hostel Mess Planner', description: 'Weekly menus, votes and a shopping list for a hostel of 200 students.', technologies: 'JavaScript, PHP', github_link: 'https://github.com/example', demo_link: '', image: '' },
    { id: 3, title: 'Bus Tracker', description: 'Shows the next university bus on a map.', technologies: 'React, Leaflet', github_link: 'https://github.com/example', demo_link: '', image: '' },
  ],
};
