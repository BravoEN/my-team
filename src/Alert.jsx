function Alert() {

  function handleSubmit(event) {
    event.preventDefault();

    let nameValue = event.target.navn.value;

    if (nameValue === '') {
        nameValue = 'Eskil';
    };

    alert(`Hei, ${nameValue}`);
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Ditt navn: <input name="navn" /></label>
        <button type='Submit'>Submit</button>
      </form>
    </div>
  );
}

export default Alert;