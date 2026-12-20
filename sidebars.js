
/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

import apiSidebar from './docs/developer/api/sidebar.ts';

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  docs: ["introduction",
    "premium",

    {
      type: 'category',
      label: 'Commands',
      link: {
        type: 'doc',
        id: 'commands/index',
      },
      collapsed: true,
      items: [
        {
          type: 'category',
          label: 'Types',
          link: {
            type: 'doc',
            id: 'commands/info/index',
          },
          collapsed: true,
          items: [
            'commands/info/slash',
            'commands/info/ephemeral',
            'commands/info/admin',
          ]
        },

        {
          type: 'category',
          label: 'Slash',
          link: {
            type: 'doc',
            id: 'commands/slash/index',
          },
          items: [
            {
              type: 'category',
              label: 'Misc',
              link: {
                type: 'doc',
                id: 'commands/slash/misc-commands',
              },
              items: [
                'commands/slash/misc/roblox-get-info',
                'commands/slash/misc/roblox-reverse-lookup',
                'commands/slash/misc/ping',
                'commands/slash/misc/pet',
                'commands/slash/misc/invite-monni',
                'commands/slash/misc/help',
                'commands/slash/misc/discord-whois',
                'commands/slash/misc/dashboard',
              ],
            },

            {
              type: 'category',
              label: 'Global',
              link: {
                type: 'doc',
                id: 'commands/slash/global-commands',
              },
              items: [
                'commands/slash/global/discord-avatar',
                'commands/slash/global/reminder-create',
                'commands/slash/global/reminder-manage',
                'commands/slash/global/tag-create',
                'commands/slash/global/tag-get',
                'commands/slash/global/tag-manage',
                'commands/slash/global/timestamp',
              ],
            },


            {
              type: 'category',
              label: 'Invite',
              link: {
                type: 'doc',
                id: 'commands/slash/invite-commands',
              },
              items: [
                'commands/slash/invite/invite-create',
                'commands/slash/invite/invite-delete',
                'commands/slash/invite/invite-sync',
                'commands/slash/invite/invite-info',
              ],
            },

            {
              type: 'category',
              label: 'Moderation',
              link: {
                type: 'doc',
                id: 'commands/slash/moderation-commands',
              },
              items: [
                'commands/slash/moderation/ban',
                'commands/slash/moderation/edit-case',
                'commands/slash/moderation/history',
                'commands/slash/moderation/kick',
                'commands/slash/moderation/mute',
                'commands/slash/moderation/purge',
                'commands/slash/moderation/remove-case',
                'commands/slash/moderation/remove-timeout',
                'commands/slash/moderation/timeout',
                'commands/slash/moderation/unban',
                'commands/slash/moderation/unmute',
                'commands/slash/moderation/warn',
              ],
            },

            {
              type: 'category',
              label: 'Points',
              link: {
                type: 'doc',
                id: 'commands/slash/point-commands',
              },
              items: [
                'commands/slash/points/balance',
                'commands/slash/points/edit',
                'commands/slash/points/leaderboard',
                'commands/slash/points/item-edit',
                'commands/slash/points/inventory',
                'commands/slash/points/shop',
                'commands/slash/points/history',
                'commands/slash/points/send',
              ],
            },

            {
              type: 'category',
              label: 'Verification',
              link: {
                type: 'doc',
                id: 'commands/slash/verification-commands',
              },
              items: [
                'commands/slash/verification/verified-account',
                'commands/slash/verification/update',
                'commands/slash/verification/verify',
              ],
            },


          ],
        },


        {
          type: 'category',
          label: 'Prefix',
          link: {
            type: 'doc',
            id: 'commands/prefix/index',
          },
          items: [
            {
              type: 'category',
              label: 'General Commands',
              link: {
                type: 'doc',
                id: 'commands/prefix/general/index',
              },
              collapsed: true,
              items: [
                'commands/prefix/general/pet-info',
                'commands/prefix/general/tic-tac-toe',
              ],
            },

            {
              type: 'category',
              label: 'Guild Commands',
              link: {
                type: 'doc',
                id: 'commands/prefix/guild/index',
              },
              collapsed: true,
              items: [
                'commands/prefix/guild/link',
              ],
            },


          ],
        },


      ],
    },
    {
      type: 'category',
      label: 'Cross guild',
      link: {
        type: 'doc',
        id: 'cross-guild/index',
      },
      collapsed: true,
      items: [
      ]
    },
    {
      type: 'category',
      label: 'General Settings',
      link: {
        type: 'doc',
        id: 'general-settings/index',
      },
      collapsed: true,
      items: [
        'general-settings/linked-channels',
      ]
    },
    {
      type: 'category',
      label: 'Modules',
      link: {
        type: 'doc',
        id: 'modules/index',
      },
      collapsed: true,
      items: [
        {
          type: 'category',
          label: 'Points',
          link: {
            type: 'doc',
            id: 'modules/points',
          },
          collapsed: true,
          items: [
            'modules/points-section/systems',
            'modules/points-section/commands',
            'modules/points-section/shops',
            'modules/points-section/milestones',
            'modules/points-section/sources',
            'modules/points-section/items',
            'modules/points-section/boosts',
          ]
        },
        {
          type: 'category',
          label: 'Automations',
          link: {
            type: 'doc',
            id: 'modules/automations/automations',
          },
          collapsed: true,
          items: [
            'modules/automations/actions-and-conditions',
            'modules/automations/mass-actions',
            'modules/automations/variables-and-templates',
            'modules/automations/custom-tags-and-filters',
            {
              type: 'category',
              label: 'Triggers',
              collapsed: true,
              items: [
                'modules/automations/triggers/message_sent',
                'modules/automations/triggers/message_edited',
                'modules/automations/triggers/message_deleted',
                'modules/automations/triggers/reaction_added',
                'modules/automations/triggers/reaction_removed',
                'modules/automations/triggers/member_joined',
                'modules/automations/triggers/member_left',
                'modules/automations/triggers/member_invited_member',
                'modules/automations/triggers/member_verified',
                'modules/automations/triggers/verification_removed',
                'modules/automations/triggers/role_added',
                'modules/automations/triggers/role_removed',
                'modules/automations/triggers/member_boosted',
                'modules/automations/triggers/boost_ended',
                'modules/automations/triggers/voice_joined',
                'modules/automations/triggers/voice_left',
                'modules/automations/triggers/voice_moved',
                'modules/automations/triggers/points_changed',
                'modules/automations/triggers/points_transferred',
                'modules/automations/triggers/points_milestone_reached',
                'modules/automations/triggers/item_received',
                'modules/automations/triggers/item_removed',
                'modules/automations/triggers/shop_purchase',
                'modules/automations/triggers/item_out_of_stock',
                'modules/automations/triggers/timer',
                'modules/automations/triggers/cron',
                'modules/automations/triggers/manual',
                'modules/automations/triggers/automation_failed',
              ]
            },
            {
              type: 'category',
              label: 'Guides',
              collapsed: true,
              items: [
                'modules/automations/guides/hello-world-command',
                'modules/automations/guides/random-interval-reward'
              ]
            },
          ]
        },
        {
          type: 'category',
          label: 'Logging',
          link: {
            type: 'doc',
            id: 'modules/logging/logging',
          },
          collapsed: true,
          items: [
            'modules/logging/invite-tracking',
          ]
        },
        {
          type: 'category',
          label: 'Verification',
          link: {
            type: 'doc',
            id: 'modules/verification/verification',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'Services',
              link: {
                type: 'doc',
                id: 'modules/verification/services/index',
              },
              collapsed: true,
              items: [
                'modules/verification/services/roblox',
                'modules/verification/services/minecraft',
              ]
            },
          ]
        },
        "modules/roles",
        "modules/automod",
        "modules/moderation",
        "modules/anti-bot",
      ],
    },
    {
      type: 'category',
      label: 'Misc',
      link: {
        type: 'doc',
        id: 'misc/index',
      },
      collapsed: true,
      items: [

        {
          type: 'category',
          label: 'FAQ',
          link: {
            type: 'doc',
            id: "misc/faq/index",
          },
          collapsed: true,
          items: [
            'misc/faq/permissions',
          ]
        },
          {
          type: 'category',
          label: 'Tools',
          link: {
            type: 'doc',
            id: "misc/tools/index",
          },
          collapsed: true,
          items: [
            'misc/tools/message-builder',
            'misc/tools/timestamp',
            'misc/tools/ansi',
            
          ]
        },
      ],
    },

    {
      type: 'category',
      label: 'Guides',
      link: {
        type: 'doc',
        id: "guides/index",
      },
      collapsed: true,
      items: [
        "guides/verification-guide",
        "guides/logging-guide",
        "guides/setting-up-points",
        "guides/monni-role-position",
        "guides/invite-tracking-rewards",
        "guides/reaction-roles",
        "guides/sync-names-verification",
      ],
    },



    {
      type: 'category',
      label: 'Developer',
      link: {
        type: 'doc',
        id: 'developer/index',
      },
      collapsed: true,
      items: [
        'developer/api-keys',
        {
          type: 'category',
          label: 'DevTools',
          link: {
            type: 'doc',
            id: 'developer/devtools/index',
          },
          collapsed: true,
          items: [
            'developer/devtools/points',
            'developer/devtools/resync'
          ]
        },
        {
          type: 'category',
          label: 'API',
          link: {
            type: 'doc',
            id: 'developer/api/monni-public-api',
          },
          collapsed: true,
          // Generated by `npx docusaurus gen-api-docs public`. The info page is
          // already the category link, so it is dropped from the items here.
          items: apiSidebar.filter(
            (item) => !(item.type === 'doc' && item.id === 'developer/api/monni-public-api'),
          ),
        },
      ],
    },

    {
      type: 'category',
      label: 'Contributing',
      link: {
        type: 'doc',
        id: 'contributing/index',
      },
      collapsed: true,
      items: [
        'contributing/help',
      ]
    },

    "localisation",
  ],



};

export default sidebars;
