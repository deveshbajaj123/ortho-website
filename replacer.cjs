const fs = require('fs');
const path = 'c:\\\\Users\\\\deves\\\\Downloads\\\\eyes\\\\dr-pravesh-website\\\\src\\\\components';

function replaceInFile(file, replacements) {
    const filePath = path + '\\\\' + file;
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    replacements.forEach(r => content = content.replace(r.search, r.replace));
    fs.writeFileSync(filePath, content);
}

replaceInFile('Testimonials.jsx', [
    { search: /eye surgery/g, replace: 'joint surgery' },
    { search: /clear vision/g, replace: 'full mobility' },
    { search: /Dr\. Gupta's/g, replace: "Dr. Pravesh's" },
    { search: /Cataract Surgery/g, replace: 'Knee Replacement' },
    { search: /eye care/g, replace: 'orthopaedic care' }
]);

replaceInFile('Services.jsx', [
    { search: /World-Class Eye Care/g, replace: 'World-Class Orthopaedic Care' },
    { search: /routine eye exams/g, replace: 'routine checkups' },
    { search: /ophthalmology services/g, replace: 'orthopaedic services' },
    { search: /https:\/\/calendly\.com\/aryanbhatia0111\/dr-rahul-consultation/g, replace: '#book' },
    { search: /Schedule an Eye Consultation/g, replace: 'Schedule a Consultation' }
]);

replaceInFile('Navbar.jsx', [
    { search: /https:\/\/calendly\.com\/aryanbhatia0111\/dr-rahul-consultation/g, replace: '#book' },
    { search: /target="_blank"/g, replace: '' },
    { search: /rel="noopener noreferrer"/g, replace: '' }
]);

replaceInFile('Hero.jsx', [
    { search: /dr-rahul-gupta\.png/g, replace: 'dr-pravesh.png' },
    { search: /https:\/\/calendly\.com\/aryanbhatia0111\/dr-rahul-consultation/g, replace: '#book' },
    { search: /target="_blank"/g, replace: '' },
    { search: /rel="noopener noreferrer"/g, replace: '' }
]);

replaceInFile('Footer.jsx', [
    { search: /https:\/\/calendly\.com\/aryanbhatia0111\/dr-rahul-consultation/g, replace: '#book' },
    { search: /Haryana Eye Specialist/g, replace: 'Knee & Hip Specialist' }
]);

replaceInFile('BookAppointment.jsx', [
    { search: /Your Best Vision/g, replace: 'Your Best Mobility' },
    { search: /eye care/g, replace: 'treatment' },
    { search: /https:\/\/calendly\.com\/aryanbhatia0111\/dr-rahul-consultation/g, replace: '#book' },
    { search: /target="_blank"/g, replace: '' },
    { search: /rel="noopener noreferrer"/g, replace: '' }
]);

replaceInFile('FAQ.jsx', [
    { search: /When should I see an eye doctor\?/g, replace: 'When should I see an orthopaedic surgeon?' },
    { search: /blurry vision, eye pain, redness, persistent dryness, sudden vision loss, flashes of light, or floaters/g, replace: 'joint pain, swelling, stiffness, or restricted movement' },
    { search: /history of eye disease/g, replace: 'history of joint injuries or arthritis' },
    { search: /cataract surgery/g, replace: 'knee or hip surgery' },
    { search: /Dr\. Gupta performs painless, injection-free, stitch-less cataract surgeries using the latest PHACO and FLACS techniques/g, replace: 'Dr. Pravesh utilizes minimally invasive techniques and advanced implants' },
    { search: /children's eye problems/g, replace: 'sports injuries in children' },
    { search: /eye doctors for kids/g, replace: 'orthopaedic doctors' },
    { search: /squint correction, amblyopia treatment, and pediatric spectacle prescriptions/g, replace: 'fracture management and pediatric trauma care' },
    { search: /your eye health/g, replace: 'your orthopaedic health' }
]);

const files = fs.readdirSync(path);
files.filter(f => f.endsWith('.jsx')).forEach(f => {
    let content = fs.readFileSync(path + '\\\\' + f, 'utf8');
    content = content.replace(/Dr\. Gupta/g, 'Dr. Pravesh');
    fs.writeFileSync(path + '\\\\' + f, content);
});
