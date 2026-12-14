function submitForm() {
    // 각 필드의 값을 가져오기
    var id = document.querySelector('input[name="id"]').value;
    var password = document.querySelector('input[name="password"]').value;
    var passwordConfirm = document.querySelector('input[name="password_confirm"]').value;
    var name = document.querySelector('input[name="name"]').value;
    var birthYear = document.querySelector('input[name="birth_year"]').value;
    var birthMonth = document.querySelector('select[name="birth_month"]').value;
    var birthDay = document.querySelector('input[name="birth_day"]').value;
    var gender = document.querySelector('input[name="gender"]:checked').value;
    var countryCode = document.querySelector('select[name="country_code"]').value;
    var phoneNumber = document.querySelector('input[name="phone_number"]').value;

    // TODO: 필요한 유효성 검사 수행

    // 서버로 데이터 전송
    fetch('/join', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            id: id,
            password: password,
            name: name,
            birthday: birthYear + '-' + birthMonth + '-' + birthDay,
            gender: gender,
            phone_number: countryCode + phoneNumber,
        }),
    })
    .then(response => response.json())
    .then(data => {
        // 서버의 응답에 따른 처리
        console.log(data);
        // TODO: 필요한 처리 추가
    })
    .catch(error => {
        console.error('Error:', error);
    });
}
