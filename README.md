# Classic 105 FM - Local Streaming Application

A local radio streaming application that relays Classic 105 FM through your own Icecast server.

## 📋 What's Included

- **Installation Guide** - Step-by-step Icecast setup instructions
- **Icecast Configuration** - Pre-configured XML for Classic 105 relay
- **Control Scripts** - PowerShell scripts to manage Icecast
- **Web Player** - Beautiful HTML5 audio player interface

## 🚀 Quick Start

### 1. Install Icecast for Windows

Follow the instructions in `INSTALLATION.md`:
1. Download Icecast from https://icecast.org/download/
2. Run the installer as Administrator
3. Complete the installation

### 2. Configure Icecast

**IMPORTANT:** You need to find the actual Classic 105 stream URL and update the configuration.

#### Option A: Find the Stream URL

1. Visit https://www.classic105.co.ke or https://radio.or.ke
2. Look for their live stream player
3. Use browser DevTools (F12) → Network tab
4. Click play on their stream
5. Look for URLs containing `.mp3`, `.aac`, or streams with ports like `:8000`
6. Copy the stream URL (example: `http://stream.classic105.co.ke:8000/stream`)

#### Option B: Common Stream URLs to Try

Classic 105 might use one of these patterns:
- `http://stream.classic105.co.ke:8000/stream`
- `http://stream.radio.co.ke:8000/classic105`
- `http://178.32.62.154:8009/stream` (example IP)

#### Update the Configuration

1. Open `icecast-relay-config.xml`
2. Find the `<relay>` section
3. Update these fields with the actual stream URL:
   ```xml
   <relay>
       <server>stream.classic105.co.ke</server>
       <port>8000</port>
       <mount>/stream</mount>
       <local-mount>/classic105</local-mount>
   </relay>
   ```

4. Copy the updated config to Icecast installation:
   ```powershell
   Copy-Item "icecast-relay-config.xml" "C:\Program Files (x86)\Icecast2 Win32\icecast.xml"
   ```

### 3. Start Icecast

Right-click on `start-icecast.ps1` and select **Run with PowerShell** (as Administrator)

Or run manually:
```powershell
cd "C:\Users\mark\Desktop\Radio"
.\start-icecast.ps1
```

### 4. Open the Player

Simply open `index.html` in your web browser:
```powershell
start index.html
```

### 5. Play the Stream

1. Click the play button (▶️)
2. Adjust volume as needed
3. Enjoy Classic 105 FM!

## 🛠️ Management Scripts

### Start Icecast
```powershell
.\start-icecast.ps1
```

### Stop Icecast
```powershell
.\stop-icecast.ps1
```

### Restart Icecast (after config changes)
```powershell
.\restart-icecast.ps1
```

## 🔍 Troubleshooting

### Stream Won't Play

1. **Check if Icecast is running:**
   - Open http://localhost:8000 in browser
   - You should see the Icecast status page

2. **Verify the stream URL is correct:**
   - Check the relay configuration in `icecast.xml`
   - Make sure the source stream is accessible
   - Test the source URL directly in VLC or browser

3. **Check Icecast logs:**
   ```
   C:\Program Files (x86)\Icecast2 Win32\logs\error.log
   ```

4. **Test with VLC:**
   - Open VLC Media Player
   - Media → Open Network Stream
   - Enter: `http://localhost:8000/classic105`

### Connection Refused

- Make sure Icecast is running
- Check if port 8000 is available (not used by another app)
- Verify firewall settings allow localhost connections

### Relay Not Working

- The source stream URL might be wrong
- The source station might be offline
- Check if the source requires authentication
- Try accessing the source stream directly in a browser

## 📊 Admin Interface

Access the Icecast admin panel:
- URL: http://localhost:8000/admin/
- Username: `admin`
- Password: `hackme` (change this in production!)

## 🔐 Security Notes

**Important:** Change default passwords before exposing to network!

Edit `icecast.xml` and update:
- `<source-password>`
- `<relay-password>`
- `<admin-password>`

## 🌐 Stream URLs

- **Local Stream:** http://localhost:8000/classic105
- **Admin Panel:** http://localhost:8000/admin/
- **Status Page:** http://localhost:8000/status.xsl

## 📝 Configuration Files

- `icecast-relay-config.xml` - Icecast server configuration
- `index.html` - Web player interface
- `start-icecast.ps1` - Start script
- `stop-icecast.ps1` - Stop script
- `restart-icecast.ps1` - Restart script

## 🎯 Features

✅ Local Icecast relay server  
✅ Beautiful web-based audio player  
✅ Volume control  
✅ Connection status monitoring  
✅ Easy start/stop scripts  
✅ Auto-reconnection on network issues  

## 📄 License

For personal use only. Respect copyright and licensing of the original radio stream.

## 🆘 Need Help?

1. Check the logs in `C:\Program Files (x86)\Icecast2 Win32\logs\`
2. Verify Icecast is running at http://localhost:8000
3. Make sure the source stream URL is correct and accessible
4. Test the source stream directly in VLC or a browser

---

**Enjoy your Classic 105 FM stream! 📻🎵**
