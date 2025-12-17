export async function getOverviewData() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return {
    views: {
      value: 7892,
      growthRate: 1.27,
    },
    profit: {
      value: 15680,
      growthRate: 8.92,
    },
    products: {
      value: 1247,
      growthRate: -3.14,
    },
    users: {
      value: 5634,
      growthRate: 5.67,
    },
  };
}

export async function getChatsData() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return [
    {
      name: "Alex Rivera",
      profile: "/images/user/user-01.png",
      isActive: true,
      lastMessage: {
        content: "Let's discuss the new project tomorrow!",
        type: "text",
        timestamp: "2024-12-19T14:30:00Z",
        isRead: false,
      },
      unreadCount: 5,
    },
    {
      name: "Sarah Chen",
      profile: "/images/user/user-03.png",
      isActive: false,
      lastMessage: {
        content: "Got the files, thanks!",
        type: "text",
        timestamp: "2024-12-19T10:15:00Z",
        isRead: true,
      },
      unreadCount: 0,
    },
    {
      name: "Marcus Johnson",
      profile: "/images/user/user-04.png",
      isActive: true,
      lastMessage: {
        content: "How's the progress?",
        type: "text",
        timestamp: "2024-12-19T10:15:00Z",
        isRead: false,
      },
      unreadCount: 1,
    },
    {
      name: "Emma Davis",
      profile: "/images/user/user-05.png",
      isActive: false,
      lastMessage: {
        content: "Meeting at 3 PM?",
        type: "text",
        timestamp: "2024-12-19T10:15:00Z",
        isRead: true,
      },
      unreadCount: 0,
    },
    {
      name: "Jordan Lee",
      profile: "/images/user/user-07.png",
      isActive: true,
      lastMessage: {
        content: "Check out this new feature!",
        type: "text",
        timestamp: "2024-12-19T10:15:00Z",
        isRead: false,
      },
      unreadCount: 2,
    },
  ];
}