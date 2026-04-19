import React from 'react';
import { Card, CardContent, Typography, Button, Box, Chip, Divider, Avatar, LinearProgress, IconButton, Tooltip } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FlagIcon from '@mui/icons-material/Flag';

export default function ProjectCard({ project, onEdit, onDelete }) {
  const getStatusConfig = (status) => {
    switch(status) {
      case 'In Progress': return { color: 'primary', label: 'In Progress' };
      case 'Delayed': return { color: 'error', label: 'Delayed' };
      case 'Completed': return { color: 'success', label: 'Completed' };
      case 'Planning': return { color: 'warning', label: 'Planning' };
      default: return { color: 'info', label: status };
    }
  };

  const statusConfig = getStatusConfig(project.status);

  // Generate initials for the Avatar
  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0][0].toUpperCase();
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      {/* Top accent line */}
      <Box sx={{ height: 4, width: '100%', bgcolor: `${statusConfig.color}.main`, position: 'absolute', top: 0, left: 0 }} />
      
      <CardContent sx={{ flexGrow: 1, pt: 3, pb: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box>
            <Typography variant="h6" component="h2" gutterBottom sx={{ color: 'white' }}>
              {project.name}
            </Typography>
            <Box display="flex" alignItems="center" color="text.secondary" mb={2}>
              <LocationOnIcon sx={{ fontSize: 16, mr: 0.5 }} />
              <Typography variant="body2">{project.location}</Typography>
            </Box>
          </Box>
          <Chip 
            label={statusConfig.label} 
            color={statusConfig.color} 
            size="small" 
            sx={{ 
              fontWeight: 'bold', 
              background: (theme) => `${theme.palette[statusConfig.color].main}25`,
              border: (theme) => `1px solid ${theme.palette[statusConfig.color].main}50`,
              color: (theme) => theme.palette.mode === 'dark' ? theme.palette[statusConfig.color].light : theme.palette[statusConfig.color].dark
            }} 
          />
        </Box>

        <Box mb={3}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Box display="flex" alignItems="center" gap={0.5}>
               <FlagIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
               <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                 Completion
               </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontWeight: 'bold', color: `${statusConfig.color}.light` }}>
              {project.progress}%
            </Typography>
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={project.progress} 
            color={statusConfig.color}
            sx={{ 
              height: 8, 
              borderRadius: 4,
              bgcolor: 'rgba(255,255,255,0.1)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
              }
            }} 
          />
        </Box>
        
        <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }} />

        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={1.5}>
            <Avatar 
              sx={{ 
                width: 32, 
                height: 32, 
                bgcolor: 'secondary.main', 
                fontSize: '0.8rem', 
                fontWeight: 'bold',
                boxShadow: '0 2px 8px rgba(244, 114, 182, 0.4)'
              }}
            >
              {getInitials(project.manager)}
            </Avatar>
            <Typography variant="body2" color="text.secondary">
              {project.manager}
            </Typography>
          </Box>
          <Box display="flex" gap={1}>
             <Tooltip title="Edit Project">
               <IconButton 
                 size="small" 
                 onClick={() => onEdit(project)} 
                 sx={{ 
                   color: 'primary.light',
                   bgcolor: 'rgba(129, 140, 248, 0.1)',
                   '&:hover': { bgcolor: 'rgba(129, 140, 248, 0.2)' }
                 }}
               >
                 <EditIcon fontSize="small" />
               </IconButton>
             </Tooltip>
             <Tooltip title="Delete Project">
               <IconButton 
                 size="small" 
                 onClick={() => onDelete(project.id)} 
                 sx={{ 
                   color: 'error.light',
                   bgcolor: 'rgba(239, 68, 68, 0.1)',
                   '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.2)' }
                 }}
               >
                 <DeleteIcon fontSize="small" />
               </IconButton>
             </Tooltip>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
