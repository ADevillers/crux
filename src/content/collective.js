// 🧠 Collective Intelligence System - Multi-agent coordination

const CollectiveSystem = (() => {
  let alpha = null; // The leader agent
  let clusters = []; // Groups of nearby agents
  let lastUpdateTime = Date.now();

  // Find alpha agent (highest mood/most experienced)
  const electAlpha = (agents) => {
    if (agents.length === 0) return null;
    
    // Find agent with highest combination of mood and age
    let bestCandidate = null;
    let bestScore = -1;
    
    agents.forEach(agent => {
      if (!agent.isActive) return;
      
      const score = agent.mood + (agent.getAge() * 2);
      if (score > bestScore) {
        bestScore = score;
        bestCandidate = agent;
      }
    });
    
    return bestCandidate;
  };

  // Form clusters of nearby agents
  const formClusters = (agents) => {
    const CLUSTER_DISTANCE = 250; // pixels
    const visitedAgents = new Set();
    const newClusters = [];
    
    agents.forEach(agent => {
      if (visitedAgents.has(agent) || !agent.isActive) return;
      
      // Find all nearby agents
      const cluster = [agent];
      visitedAgents.add(agent);
      
      agents.forEach(otherAgent => {
        if (visitedAgents.has(otherAgent) || !otherAgent.isActive) return;
        if (agent === otherAgent) return;
        
        const distance = getDistance(agent.element, otherAgent.element);
        if (distance < CLUSTER_DISTANCE) {
          cluster.push(otherAgent);
          visitedAgents.add(otherAgent);
        }
      });
      
      // Only consider it a cluster if it has 3+ agents
      if (cluster.length >= 3) {
        newClusters.push(cluster);
      }
    });
    
    return newClusters;
  };

  // Calculate distance between two elements
  const getDistance = (element1, element2) => {
    const rect1 = element1.getBoundingClientRect();
    const rect2 = element2.getBoundingClientRect();
    
    const centerX1 = rect1.left + rect1.width / 2;
    const centerY1 = rect1.top + rect1.height / 2;
    const centerX2 = rect2.left + rect2.width / 2;
    const centerY2 = rect2.top + rect2.height / 2;
    
    return Math.sqrt((centerX2 - centerX1) ** 2 + (centerY2 - centerY1) ** 2);
  };

  // Coordinate cluster behavior
  const coordinateCluster = async (cluster, aiEnabled) => {
    if (cluster.length < 3) return;
    
    // Calculate average mood of cluster
    const avgMood = cluster.reduce((sum, agent) => sum + agent.mood, 0) / cluster.length;
    
    // High anxiety clusters should coordinate defense
    if (avgMood > 60) {
      // Choose a strategy
      let strategy = 'dodge'; // default
      
      if (aiEnabled) {
        try {
          const response = await chrome.runtime.sendMessage({
            action: 'generateLeadershipStrategy',
            context: {
              agentCount: cluster.length,
              situation: 'High anxiety cluster needs coordination',
              panicLevel: avgMood
            }
          });
          
          if (response.success && response.strategy) {
            strategy = response.strategy.action;
            
            // Leader announces strategy
            if (cluster[0]) {
              DialogueSystem.speak(cluster[0], response.strategy.message);
            }
          }
        } catch (error) {
          console.warn('Collective AI failed, using default strategy:', error);
        }
      }
      
      // Execute strategy
      executeClusterStrategy(cluster, strategy);
    }
  };

  // Execute coordinated strategy
  const executeClusterStrategy = (cluster, strategy) => {
    switch (strategy) {
      case 'dodge':
        // All dodge in same direction
        cluster.forEach((agent, index) => {
          setTimeout(() => {
            if (agent.isActive) {
              BehaviorEngine.dodge(agent);
            }
          }, index * 100);
        });
        break;
        
      case 'hide':
        // All hide together
        cluster.forEach((agent, index) => {
          setTimeout(() => {
            if (agent.isActive) {
              BehaviorEngine.hide(agent);
            }
          }, index * 150);
        });
        break;
        
      case 'cluster':
      case 'group':
        // Visual clustering effect (add class)
        cluster.forEach(agent => {
          if (agent.isActive) {
            agent.element.classList.add('crux-clustered');
            setTimeout(() => {
              agent.element.classList.remove('crux-clustered');
            }, 5000);
          }
        });
        break;
        
      default:
        // Random defensive action
        cluster.forEach(agent => {
          if (agent.isActive && Math.random() < 0.5) {
            BehaviorEngine.shake(agent);
          }
        });
    }
  };

  // Alpha agent gives orders
  const alphaCommand = async (alpha, nearbyAgents, aiEnabled) => {
    if (!alpha || !alpha.isActive) return;
    if (nearbyAgents.length === 0) return;
    
    // Alpha only commands occasionally
    if (Math.random() > 0.05) return;
    
    let command = "Stay calm, everyone!";
    
    if (aiEnabled) {
      try {
        const response = await chrome.runtime.sendMessage({
          action: 'generateCollectiveMessage',
          context: {
            situation: 'Alpha agent coordinating nearby agents',
            nearbyCount: nearbyAgents.length
          }
        });
        
        if (response.success && response.message) {
          command = response.message;
        }
      } catch (error) {
        console.warn('Alpha AI command failed:', error);
      }
    } else {
      // Fallback commands
      const commands = [
        "Everyone, dodge!",
        "Stay together!",
        "We can survive this!",
        "Follow my lead!",
        "Don't give in!"
      ];
      command = commands[Math.floor(Math.random() * commands.length)];
    }
    
    // Alpha speaks command
    DialogueSystem.speak(alpha, command, { x: 0, y: -50 });
    
    // Nearby agents acknowledge
    nearbyAgents.slice(0, 3).forEach((agent, index) => {
      setTimeout(() => {
        if (agent.isActive) {
          const responses = ["Got it!", "Yes!", "I hear you!", "Okay!"];
          const response = responses[Math.floor(Math.random() * responses.length)];
          DialogueSystem.speak(agent, response, { x: 0, y: -40 });
        }
      }, 500 + index * 300);
    });
  };

  // Spread panic through nearby agents
  const spreadPanic = (epicenter, agents) => {
    if (!epicenter || !epicenter.isActive) return;
    if (epicenter.mood < 70) return; // Only if very anxious
    
    const nearbyAgents = BehaviorEngine.findNearbyAgents(epicenter, agents, 300);
    
    nearbyAgents.forEach(agent => {
      if (agent.isActive) {
        // Increase their mood
        agent.mood = Math.min(100, agent.mood + 15);
        
        // Chance to speak in panic
        if (Math.random() < 0.2) {
          const panicMessages = [
            "Oh no!",
            "It's here!",
            "Watch out!",
            "Hide!",
            "Run!"
          ];
          const message = panicMessages[Math.floor(Math.random() * panicMessages.length)];
          DialogueSystem.speak(agent, message);
        }
      }
    });
  };

  // Main update loop for collective behaviors
  const update = (agents) => {
    if (agents.length < 3) return; // Need minimum agents for collective behavior
    
    const now = Date.now();
    const deltaTime = now - lastUpdateTime;
    lastUpdateTime = now;
    
    // Only update every 3 seconds to avoid spam
    if (deltaTime < 3000) return;
    
    // Check if AI is enabled
    const aiEnabled = agents[0]?.aiEnabled || false;
    
    // Elect alpha if needed or if current alpha is gone
    if (!alpha || !alpha.isActive) {
      alpha = electAlpha(agents);
      if (alpha) {
        console.log('🕸️ Crux: Alpha agent elected');
      }
    }
    
    // Form clusters
    clusters = formClusters(agents);
    
    // Coordinate each cluster
    clusters.forEach(cluster => {
      coordinateCluster(cluster, aiEnabled);
    });
    
    // Alpha gives commands to nearby agents
    if (alpha && alpha.isActive) {
      const nearbyAgents = BehaviorEngine.findNearbyAgents(alpha, agents, 400);
      if (nearbyAgents.length > 0) {
        alphaCommand(alpha, nearbyAgents, aiEnabled);
      }
    }
    
    // Find highly anxious agents and spread panic
    const panickedAgents = agents.filter(a => a.isActive && a.mood > 80);
    panickedAgents.forEach(agent => {
      if (Math.random() < 0.3) {
        spreadPanic(agent, agents);
      }
    });
  };

  // Get current collective state
  const getState = () => {
    return {
      hasAlpha: !!alpha,
      alphaPersonality: alpha?.personality,
      clusterCount: clusters.length,
      totalInClusters: clusters.reduce((sum, cluster) => sum + cluster.length, 0)
    };
  };

  return {
    update,
    getState,
    electAlpha,
    formClusters
  };
})();

