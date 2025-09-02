function getPageno() {
    const searchParams = new URLSearchParams(location.search);
    const pageno = +(searchParams.get('pageno'));
    return (!pageno || pageno < 1) ? 1 : pageno;
}

function renderContacts(contacts) {
    const $contacts = document.getElementById('contacts');
    let html = ``;
    for (const c of contacts) {
        html += `
        <tr>
            <td>${c.no}</td>
            <td>
                <a href="read.html?no=${c.no}">${c.name}</a>
            </td>
            <td>${c.tel}</td>
            <td>${c.address}</td>
        </tr>
        `;
    }
    $contacts.innerHTML = html;
}

function renderPagination(pageno, pagesize, totalcount, blocksize = 5) {
    const $p = document.getElementById('pagination');
    const numberOfPages = Math.ceil(totalcount / pagesize);

    const prev = Math.floor((pageno - 1) / blocksize) * blocksize;
    const start = prev + 1;
    let end = prev + blocksize;
    let next = end + 1;
    if (end >= numberOfPages) {
        end = numberOfPages;
        next = 0;
    }

    let html = ``;
    if (prev > 0) {
        html += `<li class='page-item'><a class='page-link' href='list.html?pageno=${prev}'>이전으로</a></li>`;
    }

    for (let i = start; i <= end; i++) {
        html += `
        <li class='${i === pageno ? "page-item active" : "page-item"}'>
            <a class='page-link' href='list.html?pageno=${i}'>${i}</a>
        </li>`;
    }

    if (next > 0) {
        html += `<li class='page-item'><a class='page-link' href='list.html?pageno=${next}'>다음으로</a></li>`;
    }

    $p.innerHTML = html;
}

function fetchContacts(pageno) {
    const 요청url = `https://sample.bmaster.kro.kr/contacts?pageno=${pageno}&pagesize=10`;
    axios.get(요청url)
        .then(res => {
            const { pageno, pagesize, totalcount, contacts } = res.data;
            renderContacts(contacts);
            renderPagination(pageno, pagesize, totalcount);
        })
        .catch(err => {
            console.error(err);
            alert('연락처 데이터를 불러오는 중 오류가 발생했습니다.');
        });
}

// 실행 예시
document.addEventListener("DOMContentLoaded", () => {
    const pageno = getPageno();
    fetchContacts(pageno);
});