# LiveKit AI Agent - Frontend

Vue.js frontend application for LiveKit AI Agent with real-time video/audio communication and modern UI.

## Features

- 🎥 **Video Conferencing**: Real-time video/audio rooms
- 🤖 **AI Agent Integration**: Voice-powered AI assistant
- 🎨 **Modern UI**: Responsive design with Tailwind CSS
- 📱 **Mobile Friendly**: Works on all devices
- 🔄 **Real-time Updates**: Live participant management
- 🎛️ **Media Controls**: Audio/video toggle and screen sharing

## Prerequisites

- Node.js 18+
- Modern web browser with WebRTC support

## Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## Usage

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run serve
```

## Project Structure

```
frontend/
├── public/           # Static assets
├── src/
│   ├── assets/       # CSS and other assets
│   │   └── main.css  # Main stylesheet with Tailwind
│   ├── components/   # Vue components
│   │   └── LivekitRoom.vue  # Main video room component
│   ├── App.vue       # Root component
│   └── main.js       # Application entry point
├── index.html        # HTML template
├── package.json      # Dependencies and scripts
├── tailwind.config.js # Tailwind CSS configuration
└── vite.config.js    # Vite configuration
```

## Components

### LivekitRoom.vue

Main component handling:
- Room connection and management
- Audio/video controls
- Screen sharing
- Participant management
- Error handling

## Configuration

### Tailwind CSS

Configured with:
- Responsive design utilities
- Custom color schemes
- Component styling
- Dark/light mode support

### Vite

Configured for:
- Vue 3 single file components
- Tailwind CSS integration
- Hot module replacement
- Optimized builds

## Features

### Video Room
- **Join Room**: Create or join video conference rooms
- **AI Agent**: Enable AI-powered voice assistant
- **Media Controls**: Toggle audio/video, screen sharing
- **Participant Management**: See who's in the room

### User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Styling**: Clean, professional appearance
- **Accessibility**: Keyboard navigation and screen reader support
- **Error Handling**: User-friendly error messages

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Development

### Adding New Features

1. Create new Vue components in `src/components/`
2. Import and use in `App.vue` or other components
3. Style with Tailwind CSS classes
4. Test in development server

### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow responsive design principles
- Maintain consistent spacing and typography
- Test on multiple screen sizes

## Deployment

For production deployment:

1. Build the application:
   ```bash
   npm run build
   ```

2. Serve the `dist` folder with any static file server

3. Configure CORS if serving from different domains

4. Set up HTTPS for secure WebRTC connections

## Environment Variables

Create `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3001
```

## Troubleshooting

### Common Issues

1. **Microphone Not Working**: Check browser permissions and HTTPS requirement
2. **Video Not Displaying**: Ensure camera permissions and WebRTC support
3. **Connection Issues**: Verify backend server is running on correct port
4. **Build Errors**: Check Node.js version and dependencies

### Debug Mode

Enable Vue devtools and browser console for debugging.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
