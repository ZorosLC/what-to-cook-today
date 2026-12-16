# Set up automatic sync

Sync keeps two or more phones up to date through your own free Firebase database. You do this once. Firebase's free Spark plan needs no payment method.

## 1. Create the database

1. Open https://console.firebase.google.com and sign in with a Google account.
2. Create a project. Any name works, for example `cook-today`. You don't need Google Analytics.
3. In the menu, go to **Databases & Storage** > **Realtime Database** and click **Create database**.
4. Pick a location near you, choose **Locked mode**, and finish.

Choose *Realtime Database*, not *Firestore*. They are different products.

## 2. Set the rules

Open the **Rules** tab, replace everything there with this, and click **Publish**:

```json
{
  "rules": {
    "plans": {
      "$code": {
        ".read": "$code.length >= 24",
        ".write": "$code.length >= 24",
        "$item": {
          ".validate": "newData.hasChildren(['at', 'j']) && newData.child('at').isNumber() && newData.child('j').isString() && newData.child('j').val().length < 50000"
        }
      }
    }
  }
}
```

These rules let someone read or change a plan only if they know its long random code. Nobody can list the codes.

## 3. Connect the phones

1. On the **Data** tab, copy the database address. It ends in `firebasedatabase.app` or `firebaseio.com`.
2. On the phone with your history: **Settings > Automatic sync**, paste the address, tap **Start sync**.
3. Tap **Copy sync code** and send it to the other phone.
4. On the other phone: **Settings > Automatic sync**, paste the code, tap **Join**.

The joining phone takes over the first phone's settings and week plan. Meals already logged on it are kept and added.

## Good to know

- Treat the sync code like a password. Anyone who has it can see and change the plan.
- If both phones change the same thing, the later change wins.
- Changes made offline are sent when the phone is back online.
- **Stop syncing here** disconnects one phone and deletes nothing.
