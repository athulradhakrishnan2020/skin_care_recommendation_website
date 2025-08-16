

const selectBtn = document.querySelectorAll('.box');
const concernSelect = document.querySelectorAll('.boxSc');
const nextBtn = document.querySelector('.next-button');

let selectedSkinType = '';
let selectedConcern = [];

// single select skin type ---index.html page ---

if(selectBtn.length && concernSelect.length && nextBtn) {


selectBtn.forEach(box => {
    box.addEventListener('click', () => {
        selectBtn.forEach(b => b.classList.remove('selected'));
        box.classList.add('selected');
        selectedSkinType = box.textContent.trim();
    });
});

concernSelect.forEach(box => {
    box.addEventListener('click', () => {
        box.classList.toggle('selected');
        selectedConcern = Array.from(concernSelect).filter(b => b.classList.contains('selected')).map(b =>b.textContent.trim());
    });
});


nextBtn.addEventListener('click', () => {
    if (selectedSkinType && selectedConcern.length > 0) {
        localStorage.setItem('skinData',JSON.stringify({
            skinType:selectedSkinType,
            concerns:selectedConcern
        }));

        window.location.href = 'output.html';
    } else {
        alert('Please select a skin type and at least one concern.');
    }
});


// end of index.html page javaScript -----
}

//--------------------------------------------------------------------------------------

//Result Page javascript---

fetch('datastore.json')
    .then(response => response.json())
    .then(data => {
        const skinData = JSON.parse(localStorage.getItem('skinData'));

        if (!skinData) {
            document.body.innerHTML = "<p>No data found. Please go back and make a selection.</p>";
            return;
        }

        //---------------------skinType section---------------------------------------

        const skinType = data.skinTypes.find(item =>
            item.name.toLowerCase() === skinData.skinType.toLowerCase()
        );

        console.log("skinData", skinData);
        console.log("skinType", skinType);

        if(skinType) {
            document.querySelector(".skinTypeResult").textContent = skinType.name;

            document.querySelector(".skinDetailResult").textContent = skinType.detail;

            const recoList = document.querySelector(".skinRecommendationResult");
            recoList.innerHTML = '';

            skinType.recommendations.forEach(rec => {
                const li = document.createElement('li');
                li.innerHTML = `<strong>${rec.title} :</strong> ${rec.description}`;
                recoList.appendChild(li);
            });

            }
        

        //---------------------concerns section---------------------------------------

        if(skinData.concerns && skinData.concerns.length > 0) {
        document.querySelector('.skinConcernsResult').textContent =
        "Concerns:" + skinData.concerns.join(', ');

        const concernsDetailDiv = document.querySelector('.concernsDetailsContainer');
        concernsDetailDiv.innerHTML = ''; // Clear previous details

        skinData.concerns.forEach(userConcern =>{
            const concernObj = data.concerns.find(c =>
                Object.values(c).includes(userConcern)
            );

            if (concernObj) {
                const div = document.createElement('div');
                div.classList.add('concern-box');

                const title = document.createElement('h4');
                title.textContent = Object.values(concernObj)[0];
                div.appendChild(title);

                const detailKey = Object.keys(concernObj).find(k => k.startsWith('detail')); 
                const detail = document.createElement('p');
                detail.textContent = concernObj[detailKey];
                div.appendChild(detail);

                const solKey = Object.keys(concernObj).find(k => k.startsWith('solutions'));
                const solutions = concernObj[solKey];
                const ul = document.createElement('ul');
                solutions.forEach(sol => {
                    const li = document.createElement('li');
                    li.textContent = sol;
                    ul.appendChild(li);
                });
                div.appendChild(ul);

                concernsDetailDiv.appendChild(div);
            }
        });

        }

    })
    .catch(error => console.error('Error fetching data:', error));

// end of result page javascript