// Copyright (c) 2026 simpson1987
// SPDX-License-Identifier: MPL-2.0
// Source: https://github.com/simpson1987/kubejs-scripts-collection
// Tested On: MC 1.21.1 | NeoForge - 21.1.267 | The Aether 1.21.1-1.5.10
// Fixes: https://github.com/The-Aether-Team/The-Aether/issues/2825

// Fixes The Aether Issue #2825 on NeoForge 1.21.1:
// Registers missing ItemHandler capabilities so modded pipes can interact with Aether machines.
const $RegisterCapabilitiesEvent = Java.loadClass('net.neoforged.neoforge.capabilities.RegisterCapabilitiesEvent')
const $Capabilities = Java.loadClass('net.neoforged.neoforge.capabilities.Capabilities')
const $SidedInvWrapper = Java.loadClass('net.neoforged.neoforge.items.wrapper.SidedInvWrapper')
const $AetherBlockEntityTypes = Java.loadClass('com.aetherteam.aether.blockentity.AetherBlockEntityTypes')

NativeEvents.onEvent($RegisterCapabilitiesEvent, event => {
    const machineTypes = [
        $AetherBlockEntityTypes.ALTAR.get(),
        $AetherBlockEntityTypes.FREEZER.get(),
        $AetherBlockEntityTypes.INCUBATOR.get()
    ]

    for (const machineType of machineTypes) {
        event.registerBlockEntity(
            $Capabilities.ItemHandler.BLOCK,
            machineType,
            (blockEntity, side) => new $SidedInvWrapper(blockEntity, side)
        )
    }
})