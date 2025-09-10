function bookTicket() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = true; 
      if (success) resolve("🎟️ Ticket booked successfully");
      else reject("❌ Failed to book ticket");
    }, 2000);
  });
}

function checkIn() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = true;
      if (success) resolve("🛄 Check-in done, boarding started");
      else reject("❌ Check-in error");
    }, 3000);
  });
}

function flyToDestination() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = true;
      if (success) resolve("🛬 Arrived safely at your destination");
      else reject("❌ Flight delayed/canceled");
    }, 4000);
  });
}

async function travelProcess() {
  try {
    let ticket = await bookTicket();
    console.log(ticket);

    let checkin = await checkIn();
    console.log(checkin);

    let flight = await flyToDestination();
    console.log(flight);

    console.log("🎉 Enjoy your trip!");
  } catch (err) {
    console.log(" Error happened:", err);
  }
}

travelProcess();
