
function Notifications() {

  const notifications = [
    "Someone needs your MacBook Air.",
    "You have a new mutual match.",
    "Rahul sent you an exchange proposal.",
    "Your exchange request was accepted."
  ];

  return (
    <div>
      <h1>Notifications</h1>

      {notifications.map((notification, index) => (
        <div key={index}>
          <p>{notification}</p>
        </div>
      ))}

    </div>
  );
}

export default Notifications;
