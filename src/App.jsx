import React, { useState, useMemo, useEffect } from 'react';
import { 
  ThemeProvider, CssBaseline, Container, Grid, Typography, AppBar, Toolbar, 
  IconButton, Box, Avatar, Badge, Card, Button, Fab, Dialog, DialogTitle, 
  DialogContent, DialogActions, TextField, MenuItem, Snackbar, Alert, Menu, Tooltip, Slider
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AddIcon from '@mui/icons-material/Add';
import BusinessIcon from '@mui/icons-material/Business';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import WarningIcon from '@mui/icons-material/Warning';
import FilterListIcon from '@mui/icons-material/FilterList';
import { theme } from './theme';
import ProjectCard from './components/ProjectCard';

const initialProjects = [
  { id: 1, name: 'Skyline Tower', location: 'Downtown District', status: 'In Progress', progress: 65, manager: 'Alice Smith' },
  { id: 2, name: 'Riverfront Plaza', location: 'West End', status: 'Delayed', progress: 30, manager: 'Bob Jones' },
  { id: 3, name: 'Tech Park Phase 2', location: 'North Campus', status: 'In Progress', progress: 85, manager: 'Charlie Davis' },
  { id: 4, name: 'Metro Station B', location: 'East Side', status: 'Completed', progress: 100, manager: 'Diana Prince' },
  { id: 5, name: 'Harbor Bridge Repair', location: 'South Port', status: 'Planning', progress: 10, manager: 'Evan Wright' },
  { id: 6, name: 'Community Center', location: 'Suburbs', status: 'In Progress', progress: 45, manager: 'Fiona Gallagher' },
];

function App() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('constructorProjects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialProjects;
      }
    }
    return initialProjects;
  });

  useEffect(() => {
    localStorage.setItem('constructorProjects', JSON.stringify(projects));
  }, [projects]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [infoDialogOpen, setInfoDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [filter, setFilter] = useState('All');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    status: 'Planning',
    progress: 0,
    manager: ''
  });

  const handleOpenDialog = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData(project);
    } else {
      setEditingProject(null);
      setFormData({ name: '', location: '', status: 'Planning', progress: 0, manager: '' });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const handleSaveProject = () => {
    if (!formData.name || !formData.location || !formData.manager) {
      setSnackbar({ open: true, message: 'Please fill in all required fields (Name, Location, Manager)', severity: 'error' });
      return;
    }

    if (editingProject) {
      setProjects(projects.map(p => p.id === editingProject.id ? { ...formData, id: p.id } : p));
      setSnackbar({ open: true, message: 'Project updated successfully!', severity: 'success' });
    } else {
      setProjects([...projects, { ...formData, id: Date.now() }]);
      setSnackbar({ open: true, message: 'Project added successfully!', severity: 'success' });
    }
    handleCloseDialog();
  };

  const handleDeleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
    setSnackbar({ open: true, message: 'Project deleted permanently', severity: 'warning' });
  };

  const handleNotificationClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setAnchorEl(null);
  };

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter(p => p.status === filter);
  }, [projects, filter]);

  const stats = useMemo(() => [
    { title: 'Total Projects', value: projects.length, icon: <BusinessIcon color="primary" fontSize="large" />, color: 'primary' },
    { title: 'In Progress', value: projects.filter(p => p.status === 'In Progress').length, icon: <TrendingUpIcon color="info" fontSize="large" />, color: 'info' },
    { title: 'Completed', value: projects.filter(p => p.status === 'Completed').length, icon: <AssignmentTurnedInIcon color="success" fontSize="large" />, color: 'success' },
    { title: 'Delayed', value: projects.filter(p => p.status === 'Delayed').length, icon: <WarningIcon color="error" fontSize="large" />, color: 'error' },
  ], [projects]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Top App Bar with Glassmorphism */}
      <AppBar position="sticky" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Tooltip title="Experiment Info">
            <IconButton edge="start" color="inherit" aria-label="info" sx={{ mr: 2 }} onClick={() => setInfoDialogOpen(true)}>
              <InfoIcon />
            </IconButton>
          </Tooltip>
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
             <BusinessIcon sx={{ color: 'primary.light', mr: 1.5, fontSize: 28 }} />
             <Typography variant="h5" component="div" sx={{ fontWeight: 800, letterSpacing: '-0.03em' }}>
               Constructor<Box component="span" sx={{ color: 'primary.light', fontWeight: 400 }}>Dash</Box>
             </Typography>
          </Box>
          
          <Box display="flex" alignItems="center" gap={2.5}>
            <Tooltip title="Alerts & Notifications">
              <IconButton color="inherit" onClick={handleNotificationClick}>
                <Badge badgeContent={projects.filter(p => p.status === 'Delayed').length} color="error" overlap="circular">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>
            <Tooltip title="Admin Profile">
              <Avatar 
                sx={{ 
                  bgcolor: 'secondary.main', 
                  fontWeight: 'bold', 
                  cursor: 'pointer',
                  border: '2px solid rgba(255,255,255,0.2)',
                  boxShadow: '0 0 15px rgba(244, 114, 182, 0.5)'
                }}
              >
                AD
              </Avatar>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Notifications Popover */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleNotificationClose}
        transformOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{
          sx: { minWidth: 280, mt: 1.5 }
        }}
      >
        <Box sx={{ p: 2, pb: 1 }}>
           <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 1 }}>
             Active Alerts
           </Typography>
           {projects.filter(p => p.status === 'Delayed').map(p => (
             <Box key={p.id} display="flex" alignItems="center" gap={1} sx={{ mt: 1.5 }}>
               <WarningIcon color="error" fontSize="small" />
               <Typography variant="body2" color="error.light">
                 {p.name} is Delayed!
               </Typography>
             </Box>
           ))}
           {projects.filter(p => p.status === 'Delayed').length === 0 && (
             <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
               Everything is on track. No new alerts.
             </Typography>
           )}
        </Box>
      </Menu>
      
      <Container maxWidth="xl" sx={{ mt: 5, mb: 12 }}>
        
        {/* Dashboard Header */}
        <Box mb={6}>
          <Typography variant="h3" gutterBottom sx={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)', color: 'white' }}>
            Dashboard Overview
          </Typography>
          <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 400 }}>
            Welcome back. Track, manage, and execute your construction lifecycle in real-time.
          </Typography>
        </Box>

        {/* Stats Summary Cards */}
        <Grid container spacing={3} mb={8}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ display: 'flex', alignItems: 'center', p: 3, borderRadius: 4 }}>
                <Box sx={{ 
                  p: 2, 
                  borderRadius: 3, 
                  bgcolor: `rgba(255,255,255,0.03)`, 
                  border: '1px solid rgba(255,255,255,0.05)',
                  mr: 2, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: `0 0 20px ${theme.palette[stat.color].main}20`
                }}>
                  {stat.icon}
                </Box>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', color: `${stat.color}.light` }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    {stat.title}
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Controls Section */}
        <Box display="flex" flexWrap="wrap" justifyContent="space-between" alignItems="center" mb={4} gap={3}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'white' }}>
            Active Projects
          </Typography>
          <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
            <Box 
              display="flex" 
              alignItems="center" 
              sx={{ 
                background: 'rgba(0,0,0,0.3)', 
                borderRadius: '12px', 
                p: 0.5,
                border: '1px solid rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)'
              }}
            >
              {['All', 'In Progress', 'Planning', 'Delayed', 'Completed'].map(status => (
                <Button 
                  key={status}
                  size="small"
                  onClick={() => setFilter(status)}
                  sx={{ 
                    borderRadius: '8px', 
                    px: { xs: 1.5, sm: 2.5 },
                    py: 0.8,
                    bgcolor: filter === status ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: filter === status ? 'white' : 'text.secondary',
                    transition: 'all 0.2s',
                    '&:hover': {
                      bgcolor: filter === status ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)',
                    }
                  }}
                >
                  {status}
                </Button>
              ))}
            </Box>
            <Button 
              variant="contained" 
              color="primary" 
              size="large"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{ 
                borderRadius: '12px',
                boxShadow: '0 4px 20px 0 rgba(129, 140, 248, 0.4)',
                '&:hover': { boxShadow: '0 6px 25px 0 rgba(129, 140, 248, 0.6)' }
              }}
            >
              New Project
            </Button>
          </Box>
        </Box>
        
        {/* Projects Grid */}
        <Grid container spacing={3.5}>
          {filteredProjects.map((project) => (
            <Grid item xs={12} sm={6} lg={4} key={project.id}>
              <ProjectCard 
                project={project}
                onEdit={handleOpenDialog}
                onDelete={handleDeleteProject}
              />
            </Grid>
          ))}
          {filteredProjects.length === 0 && (
            <Grid item xs={12}>
              <Box sx={{ 
                textAlign: 'center', 
                py: 12, 
                background: 'rgba(255,255,255,0.02)', 
                borderRadius: 4,
                border: '1px dashed rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)'
              }}>
                <FilterListIcon sx={{ fontSize: 80, color: 'rgba(255,255,255,0.2)', mb: 3 }} />
                <Typography variant="h5" color="text.secondary">No projects found for this filter.</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  Try changing the filter or create a new project.
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>

      {/* Floating Action Button for Mobile */}
      <Fab 
        color="primary" 
        aria-label="add" 
        sx={{ 
          position: 'fixed', 
          bottom: 32, 
          right: 32, 
          display: { sm: 'none' },
          boxShadow: '0 8px 30px rgba(129, 140, 248, 0.6)'
        }}
        onClick={() => handleOpenDialog()}
      >
        <AddIcon />
      </Fab>

      {/* Add/Edit Project Dialog */}
      <Dialog 
        open={dialogOpen} 
        onClose={handleCloseDialog} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{ elevation: 0 }}
      >
        <DialogTitle sx={{ 
          fontWeight: 'bold', 
          borderBottom: '1px solid rgba(255,255,255,0.1)', 
          pb: 2, pt: 3, px: 4,
          fontSize: '1.5rem'
        }}>
          {editingProject ? 'Edit Project Details' : 'Create New Project'}
        </DialogTitle>
        <DialogContent sx={{ px: 4, py: 3 }}>
          <Box display="flex" flexDirection="column" gap={3} pt={2}>
            <TextField 
              label="Project Name" 
              variant="outlined" 
              fullWidth 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            <TextField 
              label="Location" 
              variant="outlined" 
              fullWidth 
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              required
            />
            <TextField 
              label="Project Manager" 
              variant="outlined" 
              fullWidth 
              value={formData.manager}
              onChange={(e) => setFormData({...formData, manager: e.target.value})}
              required
            />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField 
                  select
                  label="Status" 
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  fullWidth
                >
                  {['Planning', 'In Progress', 'Delayed', 'Completed'].map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Box px={1}>
                  <Typography id="progress-slider" gutterBottom color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                    Completion Progress: <strong style={{ color: 'white' }}>{formData.progress}%</strong>
                  </Typography>
                  <Slider
                    aria-labelledby="progress-slider"
                    value={formData.progress}
                    onChange={(e, newValue) => setFormData({...formData, progress: newValue})}
                    valueLabelDisplay="auto"
                    step={5}
                    marks
                    min={0}
                    max={100}
                    color="primary"
                    sx={{ mt: 1 }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 4, pt: 2, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <Button onClick={handleCloseDialog} sx={{ color: 'text.secondary', mr: 1 }}>Cancel</Button>
          <Button 
            onClick={handleSaveProject} 
            variant="contained" 
            color="primary"
            size="large"
            sx={{ px: 4 }}
          >
            {editingProject ? 'Save Changes' : 'Create Project'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Info Dialog for Experiment 1.3 */}
      <Dialog 
        open={infoDialogOpen} 
        onClose={() => setInfoDialogOpen(false)} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{ elevation: 0 }}
      >
        <DialogTitle sx={{ 
          fontWeight: 'bold', 
          borderBottom: '1px solid rgba(255,255,255,0.1)', 
          pb: 2, pt: 3, px: 4,
          fontSize: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: 1.5
        }}>
          <InfoIcon color="primary" fontSize="large" />
          Experiment 1.3
        </DialogTitle>
        <DialogContent sx={{ px: 4, py: 3 }}>
          <Typography variant="body1" paragraph color="text.primary" sx={{ mb: 3 }}>
            This application has been developed to fulfill the objectives of <strong>Experiment 1.3</strong>. The core goals achieved include:
          </Typography>
          <Box component="ol" sx={{ color: 'text.secondary', pl: 2, mb: 0 }}>
            <Typography component="li" sx={{ mb: 2 }}>
              <strong style={{ color: 'white', display: 'block', marginBottom: '4px' }}>Build a responsive layout:</strong> 
              Utilized Material UI components backed by CSS Flexbox and Grid to construct a dashboard that perfectly adapts across desktop, tablet, and mobile screens.
            </Typography>
            <Typography component="li" sx={{ mb: 2 }}>
              <strong style={{ color: 'white', display: 'block', marginBottom: '4px' }}>Create a reusable design system:</strong> 
              Established a global `theme.js` enforcing a cohesive dark-mode glassmorphism aesthetic. UI interactions like hovering, editing, and deleting are highly interactive and rigorously tested.
            </Typography>
            <Typography component="li">
              <strong style={{ color: 'white', display: 'block', marginBottom: '4px' }}>Deploy a Progressive Web App (PWA):</strong> 
              The project is bootstrapped using Vite and React, equipped with the `vite-plugin-pwa` to enable offline caching, manifest generation, and service workers for a native-like experience.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <Button 
            onClick={() => setInfoDialogOpen(false)} 
            variant="contained" 
            color="primary"
            sx={{ width: '100%' }}
          >
            Understood
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for Notifications */}
      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={5000} 
        onClose={() => setSnackbar({...snackbar, open: false})}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setSnackbar({...snackbar, open: false})} 
          severity={snackbar.severity} 
          variant="filled"
          sx={{ 
            width: '100%', 
            boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            borderRadius: 2
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default App;
